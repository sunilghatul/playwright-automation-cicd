import { test, expect } from '@fixtures/baseTest';

test.describe('Scrolling', { tag: '@external' }, () => {
  test.beforeEach(async ({ orangeHrmContactPage }) => {
    await orangeHrmContactPage.open();
  });

  test('scrolls an element into view', async ({ orangeHrmContactPage }) => {
    await orangeHrmContactPage.careersLink.scrollIntoViewIfNeeded();

    await expect(orangeHrmContactPage.careersLink).toBeInViewport();
  });

  test('scrolls to the bottom and back to the top of the page', async ({ orangeHrmContactPage, page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(orangeHrmContactPage.logo).toBeInViewport();
  });
});
