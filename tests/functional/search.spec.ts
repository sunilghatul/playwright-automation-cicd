import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { search, titles, messages } = appData;

test.describe('Product search', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('returns matching products for a valid search term', { tag: ['@smoke', '@positive'] }, async ({ homePage, searchResultsPage, page }) => {
    await homePage.header.search(search.validTerm);

    await expect(page).toHaveTitle(titles.searchPrefix + search.validTerm);
    await expect(searchResultsPage.productNames).toHaveText(search.expectedResults);
  });

  test('shows a no-results message for an unknown product', { tag: ['@negative'] }, async ({ homePage, searchResultsPage }) => {
    await homePage.header.search(search.invalidTerm);

    await expect(searchResultsPage.productCards).toHaveCount(0);
    await expect(searchResultsPage.content).toContainText(messages.search.noResults);
  });
});
