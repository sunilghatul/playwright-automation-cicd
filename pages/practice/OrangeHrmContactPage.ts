import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** OrangeHRM "Contact Sales" marketing page: a long page with a logo, styled buttons and a cookie banner. */
export class OrangeHrmContactPage extends BasePage {
  protected readonly path = practiceSites.orangeHrm.url;

  readonly acceptCookiesButton: Locator;
  readonly logo: Locator;
  readonly contactSalesButton: Locator;
  readonly careersLink: Locator;

  constructor(page: Page) {
    super(page);
    this.acceptCookiesButton = page.locator('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll');
    this.logo = page.getByAltText('OrangeHRM Logo').first();
    this.contactSalesButton = page.getByRole('button', { name: 'Contact Sales' }).first();
    this.careersLink = page.locator('a[href="https://orangehrm.com/company/careers"]');
  }

  /**
   * Opens the page and registers a handler that accepts the cookie banner whenever it shows up.
   * Replaces the old page.on('framenavigated') listener with Playwright's addLocatorHandler.
   * The site is slow, so it gets a longer navigation timeout than the 15s default.
   */
  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await this.page.addLocatorHandler(this.acceptCookiesButton, async () => {
      await this.acceptCookiesButton.click();
    });
    await super.open({ waitUntil: 'load', timeout: 45_000, ...options });
  }
}
