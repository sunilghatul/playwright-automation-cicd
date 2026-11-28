import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** HTTP basic-auth protected page on the-internet.herokuapp.com. */
export class BasicAuthPage extends BasePage {
  protected readonly path = practiceSites.basicAuth.url;

  readonly message: Locator;

  constructor(page: Page) {
    super(page);
    this.message = page.locator('#content p');
  }
}
