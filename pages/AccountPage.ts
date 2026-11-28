import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';

export class AccountPage extends StorePage {
  protected readonly path = 'index.php?route=account/account';
  private readonly logoutPath = 'index.php?route=account/logout';

  readonly sectionHeadings: Locator;
  readonly logoutHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.sectionHeadings = page.locator('#content h2');
    this.logoutHeading = page.locator('#content h1');
  }

  async logout(): Promise<void> {
    await this.page.goto(this.logoutPath);
  }
}
