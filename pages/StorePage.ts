import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

/** Parent of every OpenCart store page: adds the shared header, footer, content area and alerts. */
export abstract class StorePage extends BasePage {
  readonly header: Header;
  readonly footer: Footer;
  readonly content: Locator;
  readonly successAlert: Locator;
  readonly errorAlert: Locator;
  /** Right-hand "My Account" menu shown on account pages (Login, Register, Forgotten Password, ...). */
  readonly accountMenuLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new Header(page, this.ele);
    this.footer = new Footer(page);
    this.content = page.locator('#content');
    this.successAlert = page.locator('.alert-success');
    this.errorAlert = page.locator('.alert-danger');
    this.accountMenuLinks = page.locator('a.list-group-item');
  }

  accountMenuLink(name: string): Locator {
    return this.accountMenuLinks.filter({ hasText: name }).first();
  }
}
