import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import appData from '@data/opencart.json';

/** Non-<select> dropdowns (div-based) on the OpenCart UI practice page. */
export class CustomDropdownsPage extends BasePage {
  protected readonly path = appData.uiPages.dropdowns.path;

  readonly dropdowns: Locator;
  /** The text shown on each dropdown: its placeholder, or the selected option. */
  readonly displayedValues: Locator;

  constructor(page: Page) {
    super(page);
    this.dropdowns = page.locator('div.custom-select');
    this.displayedValues = page.locator('div.select-trigger span');
  }

  /** Opens the dropdown currently showing `placeholder` and picks `option`. */
  async select(placeholder: string, option: string): Promise<void> {
    const dropdown = this.dropdowns.filter({ has: this.page.locator('.select-trigger span', { hasText: placeholder }) }).first();
    await this.ele.click(dropdown.locator('.select-trigger'));
    await this.ele.click(dropdown.locator('.option').getByText(option, { exact: true }));
  }
}
