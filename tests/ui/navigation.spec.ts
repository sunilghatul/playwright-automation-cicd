import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { titles } = appData;

test('moves back, forward and reloads through the browser history', async ({ homePage, registerPage, page }) => {
  await homePage.open();
  await expect(page).toHaveTitle(titles.home);

  await registerPage.open();
  await expect(page).toHaveTitle(titles.register);

  await page.goBack();
  await expect(page).toHaveTitle(titles.home);

  await page.goForward();
  await expect(page).toHaveTitle(titles.register);

  await page.reload();
  await expect(page).toHaveTitle(titles.register);
});
