import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import appData from '@data/opencart.json';

/** User table with a checkbox per row on the OpenCart UI practice page. */
export class WebTablePage extends BasePage {
  protected readonly path = appData.uiPages.webTable.path;

  readonly headers: Locator;
  readonly rows: Locator;

  constructor(page: Page) {
    super(page);
    this.headers = page.locator('table thead th');
    this.rows = page.locator('table tbody tr');
  }

  /** The row whose cells include exactly `username`. */
  rowFor(username: string): Locator {
    return this.rows.filter({ has: this.page.getByRole('cell', { name: username, exact: true }) });
  }

  cellsOf(username: string): Locator {
    return this.rowFor(username).locator('td');
  }

  checkboxFor(username: string): Locator {
    return this.rowFor(username).locator('input[type="checkbox"]');
  }

  async selectUser(username: string): Promise<void> {
    await this.checkboxFor(username).check();
  }
}
