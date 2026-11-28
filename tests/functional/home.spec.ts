import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { titles, menuCategories, currency } = appData;

test.describe('Home page', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('loads with the store title and all top menu categories', { tag: ['@smoke', '@positive'] }, async ({ homePage, page }) => {
    await expect(page).toHaveTitle(titles.home);
    await expect(homePage.header.menuCategories).toHaveText(menuCategories);
  });

  test('switches product prices to Euro', { tag: ['@positive'] }, async ({ homePage }) => {
    await homePage.header.switchCurrency(currency.code);

    await expect(homePage.header.selectedCurrencySymbol).toHaveText(currency.symbol);
    await expect(homePage.productPrices.first()).toContainText(currency.symbol);
  });
});
