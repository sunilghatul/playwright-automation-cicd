// =====================================================================
// Playwright promotion pipeline: DEV -> QA -> STAGE -> (approval) -> PROD
//
//   DEV    smoke tests (@smoke)
//   QA     full regression (all tests)
//   STAGE  smoke tests (@smoke)
//   PROD   smoke tests that create no data (@smoke, minus @creates-data), only after approval
//
// A failing stage stops the run, so a build never promotes past a broken environment.
//
// Non-secret settings (BASE_URL, HEADLESS, RETRIES) come from .env.<env> in the repo.
// The OpenCart login comes only from Jenkins Credentials, as one
// "Username with password" entry per environment:
//   dev-credentials, qa-credentials, stage-credentials, prod-credentials -> APP_USERNAME / APP_PASSWORD
//
// Jenkins setup this file expects:
//   Plugins: Pipeline, NodeJS, Credentials Binding, JUnit, HTML Publisher, Allure,
//            Email Extension, Slack Notification, Timestamper
//   Tools (Manage Jenkins > Tools): NodeJS "NodeJS26", Allure Commandline "Allure", JDK "JDK-21"
//   Email: SMTP and "Default Recipients" set under Manage Jenkins > System > Extended E-mail Notification.
//   Slack: workspace + token configured.
//   HTML reports render blank under Jenkins' default Content-Security-Policy. Relax it in Manage Jenkins >
//   Script Console: System.setProperty("hudson.model.DirectoryBrowserSupport.CSP", "")  (resets on restart)
// =====================================================================

pipeline {
    agent any

    tools {
        nodejs 'NodeJS26'
        allure 'Allure'
        jdk 'JDK-21'          // the Allure command line needs Java
    }

    parameters {
        choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit', 'all'], description: 'Browser project to run in every environment')
    }

    environment {
        CI = 'true'
    }

    options {
        timestamps()
        timeout(time: 90, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '20'))
        disableConcurrentBuilds()
    }

    stages {
        stage('Install Dependencies') {
            steps {
                dir('reports') { deleteDir() }      // start every build with empty report folders
                runCmd 'npm ci'
                script {
                    def browsers = params.BROWSER == 'all' ? '' : params.BROWSER
                    // --with-deps installs Linux system packages and needs root/sudo on the agent.
                    runCmd(isUnix() ? "npx playwright install --with-deps ${browsers}" : "npx playwright install ${browsers}")
                }
            }
        }

        stage('DEV - Smoke Tests') {
            steps { runTests('dev', '--grep @smoke') }
            post { always { publishReports('dev', 'DEV Smoke') } }
        }

        stage('QA - Regression Tests') {
            steps { runTests('qa', '') }
            post { always { publishReports('qa', 'QA Regression') } }
        }

        stage('STAGE - Smoke Tests') {
            steps { runTests('stage', '--grep @smoke') }
            post { always { publishReports('stage', 'STAGE Smoke') } }
        }

        stage('Approval for PROD') {
            steps {
                script {
                    try {
                        timeout(time: 1, unit: 'HOURS') {
                            input message: 'DEV, QA and STAGE passed. Run smoke tests on PROD?', ok: 'Yes, run on PROD'
                        }
                        env.PROD_APPROVED = 'true'
                    } catch (err) {
                        echo 'PROD run was not approved (rejected or timed out). Skipping PROD smoke tests.'
                        env.PROD_APPROVED = 'false'
                    }
                }
            }
        }

        stage('PROD - Smoke Tests') {
            when { environment name: 'PROD_APPROVED', value: 'true' }
            // @creates-data tests register real accounts, so they never run on PROD.
            steps { runTests('prod', '--grep @smoke --grep-invert @creates-data') }
            post { always { publishReports('prod', 'PROD Smoke') } }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'reports/**', allowEmptyArchive: true
            script {
                def status = currentBuild.currentResult
                def emoji = status == 'SUCCESS' ? '✅' : (status == 'UNSTABLE' ? '⚠️' : '❌')
                def prod = env.PROD_APPROVED == 'true' ? 'ran' : 'skipped'
                def duration = currentBuild.durationString.replace(' and counting', '')

                // Notifications never fail the build: a broken Slack/SMTP setup only logs a warning.
                try {
                    slackSend(
                        channel: '#all-sunil-g',
                        color: status == 'SUCCESS' ? 'good' : (status == 'UNSTABLE' ? 'warning' : 'danger'),
                        message: """*Playwright pipeline* ${emoji} ${status}
*Job:* ${env.JOB_NAME} #${env.BUILD_NUMBER}
*Browser:* ${params.BROWSER} | *PROD:* ${prod}
*Duration:* ${duration}
<${env.BUILD_URL}|Open build> | <${env.BUILD_URL}QA_20Regression_20-_20Allure_20Report/|QA Allure Report> | <${env.BUILD_URL}PROD_20Smoke_20-_20Allure_20Report/|PROD Allure Report> | <${env.BUILD_URL}console|Console log>"""
                    )
                } catch (err) {
                    echo "Slack notification failed: ${err.message}"
                }

                // Sends to "Default Recipients" in Manage Jenkins > System > Extended E-mail Notification.
                try {
                    // TEST_COUNTS and FAILED_TESTS are Email Extension tokens. The \$ stops Groovy from
                    // reading them, so the email plugin fills them in from the junit results.
                    emailext(
                        to: '$DEFAULT_RECIPIENTS',
                        subject: "Automation Test Report ${emoji} ${status} - ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                        mimeType: 'text/html',
                        attachmentsPattern: 'reports/email/*.html',
                        body: """<html><body style="font-family: Arial, sans-serif;">
<p>Hi,</p>
<p>Please find the automation test results for build <b>#${env.BUILD_NUMBER}</b> below.
The full Allure report for each environment is attached: download the HTML file and open it in any browser.</p>
<h2>${emoji} Playwright pipeline: ${status}</h2>
<table border="1" cellpadding="6" style="border-collapse: collapse;">
  <tr style="background:#f2f2f2"><th>Total</th><th>Passed</th><th>Failed</th><th>Skipped</th></tr>
  <tr>
    <td align="center">\${TEST_COUNTS,var="total"}</td>
    <td align="center" style="color:green"><b>\${TEST_COUNTS,var="pass"}</b></td>
    <td align="center" style="color:red"><b>\${TEST_COUNTS,var="fail"}</b></td>
    <td align="center">\${TEST_COUNTS,var="skip"}</td>
  </tr>
</table>
<br>
<table cellpadding="6" style="border-collapse: collapse;">
  <tr><td><b>Job</b></td><td>${env.JOB_NAME} #${env.BUILD_NUMBER}</td></tr>
  <tr><td><b>Browser</b></td><td>${params.BROWSER}</td></tr>
  <tr><td><b>Environments</b></td><td>DEV smoke, QA regression, STAGE smoke, PROD smoke (${prod})</td></tr>
  <tr><td><b>Duration</b></td><td>${duration}</td></tr>
</table>
<p><b>Failed tests:</b><br>\${FAILED_TESTS}</p>
<p>Regards,<br>QA Automation</p>
</body></html>"""
                    )
                } catch (err) {
                    echo "Email notification failed: ${err.message}"
                }
            }
        }
        success { echo 'PIPELINE: ✅ SUCCESS' }
        unstable { echo 'PIPELINE: ⚠️ UNSTABLE' }
        failure { echo 'PIPELINE: ❌ FAILED' }
    }
}

// Runs the Playwright tests against one environment with that environment's credentials.
def runTests(String testEnv, String extraArgs) {
    def project = params.BROWSER == 'all' ? '' : "--project=${params.BROWSER}"
    withEnv(["TEST_ENV=${testEnv}"]) {
        withCredentials([usernamePassword(credentialsId: "${testEnv}-credentials",
                                          usernameVariable: 'APP_USERNAME', passwordVariable: 'APP_PASSWORD')]) {
            runCmd "npx playwright test ${project} ${extraArgs}"
        }
    }
}

// Publishes JUnit results, the Playwright HTML report and an Allure report for one environment.
def publishReports(String testEnv, String title) {
    def base = "reports/${testEnv}"
    junit allowEmptyResults: true, testResults: "${base}/junit.xml"
    try {
        runCmd "allure generate ${base}/allure-results --clean -o ${base}/allure-report"
        // allurerc.mjs makes this a single self-contained HTML file. Copy it with a clear name
        // into reports/email/ so the email step can attach it, e.g. Allure-QA-Build-12.html
        def single = "${base}/allure-report/index.html"
        if (fileExists(single)) {
            writeFile file: "reports/email/Allure-${testEnv.toUpperCase()}-Build-${env.BUILD_NUMBER}.html",
                      text: readFile(file: single, encoding: 'UTF-8'), encoding: 'UTF-8'
        }
    } catch (err) {
        echo "Allure report not generated for ${testEnv}: ${err.message}"
    }
    publishHTML(target: [reportName: "${title} - Playwright Report", reportDir: "${base}/html",
                         reportFiles: 'index.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
    publishHTML(target: [reportName: "${title} - Allure Report", reportDir: "${base}/allure-report",
                         reportFiles: 'index.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
}

// Runs a shell command on Linux/macOS agents and a batch command on Windows agents.
def runCmd(String command) {
    if (isUnix()) {
        sh command
    } else {
        bat command
    }
}
