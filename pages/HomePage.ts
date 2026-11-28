import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';

export class HomePage extends StorePage {
  protected readonly path = '';

  readonly productCards: Locator;
  readonly productPrices: Locator;
  readonly allLinks: Locator;
  readonly imagesWithAlt: Locator;

  constructor(page: Page) {
    super(page);
    this.productCards = page.locator('.product-thumb');
    this.productPrices = page.locator('.product-thumb .price');
    this.allLinks = page.locator('a[href]');
    this.imagesWithAlt = page.locator('img[alt]');
  }

  productImage(productName: string): Locator {
    return this.page.getByAltText(productName, { exact: true }).first();
  }

  productCard(productName: string): Locator {
    return this.productCards.filter({ hasText: productName });
  }

  async addToCart(productName: string): Promise<void> {
    await this.ele.click(this.productCard(productName).locator('button[onclick*="cart.add"]'));
  }
}
