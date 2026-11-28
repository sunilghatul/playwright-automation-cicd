import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** playwright.dev home page (the scaffold example that ships with Playwright). */
export class PlaywrightDevPage extends BasePage {
  protected readonly path = practiceSites.playwrightDev.url;

  readonly getStartedLink: Locator;
  readonly mainHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.mainHeading = page.locator('article h1');
  }

  async goToGetStarted(): Promise<void> {
    await this.ele.click(this.getStartedLink);
  }
}
