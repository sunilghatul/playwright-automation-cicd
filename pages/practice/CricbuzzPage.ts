import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** Cricbuzz home page. Often blocks automated browsers with an "Access Denied" page. */
export class CricbuzzPage extends BasePage {
  protected readonly path = practiceSites.cricbuzz.url;

  /** Links to individual matches. Starts with the path, so app-store links mentioning "live-cricket-scores" are excluded. */
  readonly matchLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.matchLinks = page.locator('a[href^="/live-cricket-scores/"]');
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }

  /**
   * Opens the home page and reports whether it is usable: false when the site
   * does not respond in time or answers automated browsers with "Access Denied".
   */
  async openIfReachable(): Promise<boolean> {
    try {
      await this.open();
    } catch {
      return false;
    }
    return (await this.page.title()) !== practiceSites.cricbuzz.blockedTitle;
  }
}
