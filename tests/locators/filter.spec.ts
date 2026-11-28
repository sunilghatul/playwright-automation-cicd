import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { footer, titles } = appData;

test('narrows a list of links with locator.filter() and opens one', async ({ loginPage, page }) => {
  await loginPage.open();

  // footer.link() = all footer links filtered by text and visibility.
  const privacyPolicy = loginPage.footer.link(footer.privacyPolicyLink);
  await expect(privacyPolicy).toHaveCount(1);

  await privacyPolicy.click();
  await expect(page).toHaveTitle(titles.privacyPolicy);
});
