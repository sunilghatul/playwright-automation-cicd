import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';

export class SearchResultsPage extends StorePage {
  protected readonly path = 'index.php?route=product/search';

  readonly productCards: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    super(page);
    this.productCards = page.locator('.product-thumb');
    this.productNames = page.locator('.product-thumb h4 a');
  }
}
