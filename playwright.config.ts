import { defineConfig, devices } from '@playwright/test';
import  dotenv from 'dotenv';

const ENV = process.env.ENV || "qa";
console.log('Runing tests on env ', ENV);


   //dotenv.config({ path: `config/.env.${ENV}`, quiet: true }); // load .env file (BASE_URL, ENV, credentials etc.)
if (!process.env.ENV_LOADED) {
  dotenv.config({ path: `config/.env.${ENV}`, quiet: true  });
  process.env.ENV_LOADED = 'true';
}


export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  /* Global test timeout — fails a test if it runs longer than this */
  timeout: 60 * 1000, // 60s per test

  /* Timeout for expect() assertions (e.g. toBeVisible, toHaveText) */
  expect: {
    timeout: 10 * 1000,
  },

  reporter: [
    ['html',  { outputFile: 'test-results/results.json' , open: 'never' }],
    ['allure-playwright', { outputFile: 'allure-results' , suitTitle : true}],
    ['list'],                 // nice console output while running
   // ['json'], // useful for CI dashboards
  ],

  /* Where Playwright stores test artifacts (screenshots, videos, traces) */
  outputDir: 'test-results/',

  use: {
    /* Centralize your AUT URL so tests don't hardcode it */

    baseURL : process.env.BASE_URL,
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',   // record video only when a test fails

    /* Per-action timeout — e.g. click(), fill() */
    actionTimeout: 15 * 1000,

    /* Timeout for page.goto() */
    navigationTimeout: 30 * 1000,

    /* Helpful for debugging flaky CI failures */
    viewport: { width: 1366, height: 768 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  /* If your app needs login/session/db setup before tests run */
  // globalSetup: require.resolve('./global-setup'),
  // globalTeardown: require.resolve('./global-teardown'),

  /* Auto-start your app/server before tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});