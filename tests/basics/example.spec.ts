import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { playwrightDev } = practiceSites;

// The example that ships with `npm init playwright`, rewritten with a page object.

test('has title', { tag: '@external' }, async ({ playwrightDevPage, page }) => {
  await playwrightDevPage.open();

  await expect(page).toHaveTitle(new RegExp(playwrightDev.titlePattern));
});

test('get started link', { tag: '@external' }, async ({ playwrightDevPage }) => {
  await playwrightDevPage.open();
  await playwrightDevPage.goToGetStarted();

  await expect(playwrightDevPage.mainHeading).toHaveText(playwrightDev.installationHeading);
});
