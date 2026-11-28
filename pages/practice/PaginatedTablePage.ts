import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** Paginated DataTables grid (OS / Browser / City / Country) on the selectorshub practice page. */
export class PaginatedTablePage extends BasePage {
  protected readonly path = practiceSites.pagination.url;

  readonly rows: Locator;
  readonly nextPageButton: Locator;
  /** "Showing 1 to 10 of 99 entries": changes once a new page has been drawn. */
  readonly pageInfo: Locator;

  constructor(page: Page) {
    super(page);
    this.rows = page.locator('#tablepress-1 tbody tr');
    this.nextPageButton = page.locator('button.dt-paging-button.next');
    this.pageInfo = page.locator('#tablepress-1_info');
  }

  /** Waits for the HTML only: this WordPress page keeps loading ads long after the table is usable. */
  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }

  /** Rows on the current page whose Country column is exactly `country`. */
  rowsForCountry(country: string): Locator {
    return this.rows.filter({ has: this.page.locator('td:last-child', { hasText: new RegExp(`^${country}$`) }) });
  }

  checkboxIn(row: Locator): Locator {
    return row.locator('input[type="checkbox"]');
  }

  async isLastPage(): Promise<boolean> {
    return this.nextPageButton.isDisabled();
  }

  /** Clicks "Next" and waits until the table has actually redrawn the next page. */
  async goToNextPage(): Promise<void> {
    const currentInfo = (await this.pageInfo.textContent()) ?? '';
    await this.ele.click(this.nextPageButton);
    await expect(this.pageInfo).not.toHaveText(currentInfo);
  }

  /** Pages forward until a row for `country` appears. Returns that row, or null after the last page. */
  async findRowAcrossPages(country: string): Promise<Locator | null> {
    while (true) {
      const row = this.rowsForCountry(country).first();
      if ((await row.count()) > 0) {
        return row;
      }
      if (await this.isLastPage()) {
        return null;
      }
      await this.goToNextPage();
    }
  }

  /** Ticks the checkbox of every `country` row on every page. Returns how many were ticked. */
  async checkAllRowsAcrossPages(country: string): Promise<number> {
    let checked = 0;
    while (true) {
      for (const row of await this.rowsForCountry(country).all()) {
        await this.checkboxIn(row).check();
        checked++;
      }
      if (await this.isLastPage()) {
        return checked;
      }
      await this.goToNextPage();
    }
  }
}
