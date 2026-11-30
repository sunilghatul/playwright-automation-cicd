import { test, expect } from '@fixtures/baseTest';
import { generateUser, uniqueEmail, RegisterUser } from '@utils/testData';
import { registerAccountViaApi } from '@utils/accountApi';
import appData from '@data/opencart.json';

const { titles, headings, invalidInputs, messages } = appData;

// @creates-data: every run registers a new account, so the PROD stage skips this file.
test.describe('Login', { tag: '@creates-data' }, () => {
  let registeredUser: RegisterUser;

  // Create the account over HTTP: faster and more stable than going through the registration UI.
  test.beforeAll(async ({ request }) => {
    registeredUser = generateUser();
    await registerAccountViaApi(request, registeredUser);
  });

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.open();
    await expect(page).toHaveTitle(titles.login);
  });

  test('logs in with valid credentials and logs out', { tag: ['@smoke', '@positive'] }, async ({ loginPage, accountPage, page }) => {
    await loginPage.login(registeredUser.email, registeredUser.password);

    await expect(page).toHaveTitle(titles.myAccount);
    await expect(accountPage.sectionHeadings.first()).toHaveText(headings.myAccount);

    await accountPage.logout();
    await expect(accountPage.logoutHeading).toHaveText(headings.logout);
  });

  test('rejects an email that is not registered', { tag: ['@negative'] }, async ({ loginPage }) => {
    await loginPage.login(uniqueEmail('unknown'), invalidInputs.anyPassword);

    await expect(loginPage.errorAlert).toContainText(messages.login.invalidCredentials);
  });

  test('rejects a registered email with the wrong password', { tag: ['@negative'] }, async ({ loginPage, page }) => {
    await loginPage.login(registeredUser.email, invalidInputs.wrongPassword);

    await expect(loginPage.errorAlert).toContainText(messages.login.invalidCredentials);
    await expect(page).toHaveTitle(titles.login);
  });

  // A unique email is used on purpose: the site locks an email for 1 hour after repeated failed
  // attempts, so a shared value (like an empty email) would eventually lock out every run.
  test('rejects a login with an empty password', { tag: ['@negative'] }, async ({ loginPage }) => {
    await loginPage.login(uniqueEmail('nopassword'), '');

    await expect(loginPage.errorAlert).toContainText(messages.login.invalidCredentials);
  });

  test('redirects a guest from My Account to the login page', { tag: ['@negative'] }, async ({ accountPage, loginPage, page }) => {
    await accountPage.open();

    await expect(page).toHaveURL(loginPage.urlPattern);
    await expect(page).toHaveTitle(titles.login);
  });

  test('shows an error when resetting the password for an unknown email', { tag: ['@negative'] }, async ({ loginPage, forgottenPasswordPage, page }) => {
    await loginPage.goToForgottenPassword();
    await expect(page).toHaveTitle(titles.forgottenPassword);

    await forgottenPasswordPage.requestPasswordReset(uniqueEmail('unknown'));

    await expect(forgottenPasswordPage.errorAlert).toContainText(messages.forgottenPassword.emailNotFound);
  });
});
