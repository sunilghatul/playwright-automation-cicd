import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { google } = practiceSites;

test('opens Google and checks the page title', { tag: '@external' }, async ({ page }) => {
  await page.goto(google.url);

  await expect(page).toHaveTitle(google.title);
});
