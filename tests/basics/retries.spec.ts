import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { headings } = appData;

// Retries can be set for the whole run (`retries` in playwright.config.ts / RETRIES in .env)
// or, as here, for one group of tests.

test.describe('Retries', () => {
  test.describe.configure({ retries: 2 });

  test('fails on the first attempt and passes on retry', async ({ registerPage }, testInfo) => {
    await registerPage.open();

    // Simulates a flaky step: only the first attempt fails, so the report marks this test "flaky".
    expect(testInfo.retry, 'first attempt fails on purpose to demonstrate retries').toBeGreaterThan(0);
    await expect(registerPage.heading).toHaveText(headings.register);
  });
});
