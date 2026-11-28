import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { titles, demo } = appData;

// Test annotations: skip, fixme, fail and slow.
// test.only(...) focuses one test while debugging locally; `forbidOnly` in the config rejects it in CI.

test('skip: runs on every browser except WebKit', async ({ registerPage, page, browserName }) => {
  test.skip(browserName === 'webkit', 'Demonstrates skipping a test for one browser');

  await registerPage.open();
  await expect(page).toHaveTitle(titles.register);
});

test.fixme('fixme: known issue, not run until it is fixed', async ({ registerPage }) => {
  await registerPage.open();
});

test('fail: expected to fail, so the run stays green while the bug exists', async ({ registerPage }) => {
  test.fail(true, 'The last name field is empty, so this assertion is wrong on purpose');

  await registerPage.open();
  await expect(registerPage.lastName).toHaveValue(demo.intentionallyWrongText, { timeout: 2_000 });
});

test('slow: triples the timeout for a slow scenario', async ({ registerPage }) => {
  test.slow();

  await registerPage.open();
  await expect(registerPage.firstName).toBeVisible();
});
