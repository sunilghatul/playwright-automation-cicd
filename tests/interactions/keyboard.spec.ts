import { test, expect } from '@fixtures/baseTest';
import { generateUser } from '@utils/testData';
import appData from '@data/opencart.json';

const { headings } = appData;

test('fills the registration form with the keyboard only (Tab, Space, Enter)', async ({ registerPage, accountSuccessPage, page }) => {
  const user = generateUser();
  await registerPage.open();

  // Start in the first field, then let Tab move focus through the form in DOM order.
  await registerPage.firstName.focus();
  for (const value of [user.firstName, user.lastName, user.email, user.telephone, user.password, user.password]) {
    await page.keyboard.type(value);
    await page.keyboard.press('Tab');
  }
  await expect(registerPage.confirmPassword).toHaveValue(user.password);

  // Space toggles a focused checkbox; Tab then moves to the Continue button and Enter submits.
  await registerPage.privacyPolicyCheckbox.focus();
  await page.keyboard.press('Space');
  await expect(registerPage.privacyPolicyCheckbox).toBeChecked();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');

  await expect(accountSuccessPage.heading).toHaveText(headings.accountCreated);
});
