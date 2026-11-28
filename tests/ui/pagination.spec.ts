import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { pagination } = practiceSites;

test.describe('Pagination', { tag: '@external' }, () => {
  test.beforeEach(async ({ paginatedTablePage }) => {
    await paginatedTablePage.open();
    await expect(paginatedTablePage.rows.first()).toBeVisible();
  });

  test('finds a country on a later page and ticks its checkbox', async ({ paginatedTablePage }) => {
    const row = await paginatedTablePage.findRowAcrossPages(pagination.countryOnLaterPage);

    expect(row, `${pagination.countryOnLaterPage} should be in the table`).not.toBeNull();
    await paginatedTablePage.checkboxIn(row!).check();
    await expect(paginatedTablePage.checkboxIn(row!)).toBeChecked();
  });

  test('reaches the last page when the country does not exist', async ({ paginatedTablePage }) => {
    const row = await paginatedTablePage.findRowAcrossPages(pagination.missingCountry);

    expect(row).toBeNull();
    await expect(paginatedTablePage.nextPageButton).toBeDisabled();
  });

  test('ticks every row for a country across all pages', async ({ paginatedTablePage }) => {
    test.slow(); // walks all 10 pages and ticks dozens of checkboxes
    const checkedCount = await paginatedTablePage.checkAllRowsAcrossPages(pagination.repeatedCountry);

    expect(checkedCount).toBeGreaterThan(0);
    await expect(paginatedTablePage.nextPageButton).toBeDisabled();
  });
});
