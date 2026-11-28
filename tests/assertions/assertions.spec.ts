import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { menuCategories, footer } = appData;

test('generic value assertions', async () => {
  // Plain values: checked immediately, no auto-waiting.
  expect(1 + 1).toBe(2);
  expect('Playwright').toEqual('Playwright');
  expect('Playwright').toContain('Play');
  expect([1, 2, 4]).toEqual([1, 2, 4]);
  expect(true).toBeTruthy();
  expect(false).toBeFalsy();
  expect([]).toBeTruthy();
  expect(0).toBeFalsy();
  expect(null).toBeNull();
  expect(50).toBeGreaterThan(10);
  expect({ name: 'Sunil' }).toEqual({ name: 'Sunil' });
});

test('locator-based (web-first) assertions', async ({ registerPage }) => {
  // Locator assertions retry until they pass or the expect timeout (5s) is reached. Always await them.
  await registerPage.open();

  const firstCategory = registerPage.header.menuCategory(menuCategories[0]);
  await expect(firstCategory).toBeVisible();
  await expect(firstCategory).toHaveText(menuCategories[0]);

  await expect(registerPage.firstName).toBeEditable();
  await expect(registerPage.firstName).toBeEmpty();

  await expect(registerPage.footer.links).toHaveCount(footer.linkCount);
  await expect(registerPage.footer.columnHeadings).toHaveText(footer.columnHeadings);
});
