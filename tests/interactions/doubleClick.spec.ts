import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { doubleClick } = practiceSites;

test.describe('Double click', { tag: '@external' }, () => {
  test.beforeEach(async ({ doubleClickPage }) => {
    await doubleClickPage.open();
  });

  test('registers a double click with dblclick()', async ({ doubleClickPage }) => {
    await doubleClickPage.clickArea.dblclick();

    await expect(doubleClickPage.clickCount).toHaveText(doubleClick.expectedCount);
  });

  test('registers a double click with click({ clickCount: 2 })', async ({ doubleClickPage }) => {
    await doubleClickPage.clickArea.click({ clickCount: 2 });

    await expect(doubleClickPage.clickCount).toHaveText(doubleClick.expectedCount);
  });
});
