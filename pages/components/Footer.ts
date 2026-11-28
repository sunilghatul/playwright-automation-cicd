import { Page, Locator } from '@playwright/test';

/** Store footer: link columns (Information, Customer Service, Extras, My Account). */
export class Footer {
  readonly links: Locator;
  readonly columnHeadings: Locator;

  constructor(page: Page) {
    this.links = page.locator('footer a');
    this.columnHeadings = page.locator('footer h5');
  }

  /** A visible footer link by its text, using locator.filter(). */
  link(name: string): Locator {
    return this.links.filter({ hasText: name, visible: true });
  }
}
