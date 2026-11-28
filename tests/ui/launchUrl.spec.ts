import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';
import practiceSites from '@data/practiceSites.json';

const { titles } = appData;

test.describe('Launching a URL with goto options', () => {
  test('sends a referer header', async ({ homePage, page }) => {
    await homePage.open({ referer: practiceSites.referer });

    await expect(page).toHaveTitle(titles.home);
  });

  test('returns as soon as the server responds (waitUntil: commit)', async ({ homePage, page }) => {
    await homePage.open({ waitUntil: 'commit' });

    // goto returned early, so the web-first assertion waits for the page to finish loading.
    await expect(page).toHaveTitle(titles.home);
  });
});
