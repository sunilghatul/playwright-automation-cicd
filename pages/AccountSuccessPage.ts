import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';

/** Shown right after a successful registration. */
export class AccountSuccessPage extends StorePage {
  protected readonly path = 'index.php?route=account/success';

  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('#content h1');
  }
}
