import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { newWindow } = practiceSites;

test('handles a link that opens in a new tab (popup)', { tag: '@external' }, async ({ newWindowPage, page }) => {
  await newWindowPage.open();

  // Start waiting for the popup before the click that opens it.
  const popupPromise = page.waitForEvent('popup');
  await newWindowPage.openNewWindowLink.click();
  const popup = await popupPromise;

  await expect(popup).toHaveTitle(newWindow.newWindowTitle);

  await popup.close();
  await expect(newWindowPage.heading).toHaveText(newWindow.parentHeading);
});
