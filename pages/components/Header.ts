import { Page, Locator } from '@playwright/test';
import { Elementutil } from '@utils/Elementutil';

/** Store header shown on every page: search, currency switcher, cart summary and category menu. */
export class Header {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly currencyToggle: Locator;
  readonly selectedCurrencySymbol: Locator;
  readonly cartTotal: Locator;
  readonly menuCategories: Locator;
  /** Sub-category links inside the menu dropdowns (visible on hover). */
  readonly menuDropdownLinks: Locator;

  constructor(private readonly page: Page, private readonly ele: Elementutil) {
    this.menuDropdownLinks = page.locator('#menu .dropdown-inner ul li a');
    this.searchInput = page.locator('#search input[name="search"]');
    this.searchButton = page.locator('#search button');
    this.currencyToggle = page.locator('#form-currency button.dropdown-toggle');
    this.selectedCurrencySymbol = page.locator('#form-currency strong');
    this.cartTotal = page.locator('#cart-total');
    this.menuCategories = page.locator('#menu .navbar-nav > li > a');
  }

  async search(term: string): Promise<void> {
    await this.ele.fill(this.searchInput, term);
    await this.ele.click(this.searchButton);
  }

  /** Top menu link for a category, e.g. "Desktops". */
  menuCategory(name: string): Locator {
    return this.menuCategories.filter({ hasText: name }).first();
  }

  /** The dropdown panel that opens when hovering a top menu category. */
  menuDropdown(name: string): Locator {
    return this.page.locator('#menu .navbar-nav > li.dropdown').filter({ hasText: name }).first().locator('.dropdown-menu');
  }

  /** Switches currency by its ISO code, e.g. "EUR", "GBP", "USD". */
  async switchCurrency(code: string): Promise<void> {
    await this.ele.click(this.currencyToggle);
    await this.ele.click(this.page.locator(`button[name="${code}"]`));
  }
}
