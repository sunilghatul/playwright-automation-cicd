import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** Double-click counter on cps-check.com. */
export class DoubleClickPage extends BasePage {
  protected readonly path = practiceSites.doubleClick.url;

  readonly clickArea: Locator;
  readonly clickCount: Locator;

  constructor(page: Page) {
    super(page);
    this.clickArea = page.locator('#clicker');
    this.clickCount = page.locator('#count');
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }
}
