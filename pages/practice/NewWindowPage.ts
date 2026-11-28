import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** the-internet.herokuapp.com "Multiple Windows": a link that opens a page in a new tab. */
export class NewWindowPage extends BasePage {
  protected readonly path = practiceSites.newWindow.url;

  readonly heading: Locator;
  readonly openNewWindowLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h3');
    this.openNewWindowLink = page.getByRole('link', { name: 'Click Here' });
  }
}
