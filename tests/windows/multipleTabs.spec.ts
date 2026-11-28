import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { newWindow } = practiceSites;

test('opens several tabs, closes all but the parent and keeps working in it', { tag: '@external' }, async ({ newWindowPage, page, context }) => {
  await newWindowPage.open();

  for (let i = 0; i < newWindow.tabsToOpen; i++) {
    const newTab = context.waitForEvent('page');
    await newWindowPage.openNewWindowLink.click();
    await expect(await newTab).toHaveTitle(newWindow.newWindowTitle);
  }
  expect(context.pages()).toHaveLength(1 + newWindow.tabsToOpen);

  for (const tab of context.pages()) {
    if (tab !== page) {
      await tab.close();
    }
  }
  expect(context.pages()).toHaveLength(1);

  await page.bringToFront();
  await expect(newWindowPage.heading).toHaveText(newWindow.parentHeading);
});
