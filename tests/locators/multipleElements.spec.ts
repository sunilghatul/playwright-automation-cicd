import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { accountMenuLinks, footer } = appData;

test.describe('Working with multiple elements', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('reads the text of every account menu link', async ({ loginPage }) => {
    await expect(loginPage.accountMenuLinks).toHaveText(accountMenuLinks);
  });

  test('checks every footer link has an href', async ({ loginPage }) => {
    await expect(loginPage.footer.links).toHaveCount(footer.linkCount);

    for (const link of await loginPage.footer.links.all()) {
      await expect(link).toHaveAttribute('href', /.+/);
    }
  });
});
