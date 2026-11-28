import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { titles, headings } = appData;

// test.describe groups related tests; each group can have its own hooks and settings.

test.describe('Register page - page details', () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.open();
  });

  test('has the correct title', async ({ page }) => {
    await expect(page).toHaveTitle(titles.register);
  });

  test('has the register route in the URL', async ({ registerPage, page }) => {
    await expect(page).toHaveURL(registerPage.urlPattern);
  });
});

test.describe('Register page - form', () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.open();
  });

  test('shows the Register Account heading', async ({ registerPage }) => {
    await expect(registerPage.heading).toHaveText(headings.register);
  });

  test('shows the first name field', async ({ registerPage }) => {
    await expect(registerPage.firstName).toBeVisible();
  });
});
