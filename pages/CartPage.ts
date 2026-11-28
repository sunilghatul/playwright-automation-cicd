import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';

export class CartPage extends StorePage {
  protected readonly path = 'index.php?route=checkout/cart';

  readonly cartItems: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('#content .table-responsive');
  }
}
