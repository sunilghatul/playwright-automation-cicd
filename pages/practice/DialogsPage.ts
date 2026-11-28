import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** JavaScript alert / confirm / prompt demo on testpages.eviltester.com. */
export class DialogsPage extends BasePage {
  protected readonly path = practiceSites.dialogs.url;

  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;
  readonly alertResult: Locator;
  readonly confirmReturnValue: Locator;
  readonly promptReturnValue: Locator;

  constructor(page: Page) {
    super(page);
    this.alertButton = page.locator('#alertexamples');
    this.confirmButton = page.locator('#confirmexample');
    this.promptButton = page.locator('#promptexample');
    this.alertResult = page.locator('#alertexplanation');
    this.confirmReturnValue = page.locator('#confirmreturn');
    this.promptReturnValue = page.locator('#promptreturn');
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }
}
