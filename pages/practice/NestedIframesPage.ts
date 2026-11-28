import { Page, Locator, FrameLocator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** Three iframes nested inside each other on selectorshub.com. */
export class NestedIframesPage extends BasePage {
  protected readonly path = practiceSites.nestedIframes.url;

  readonly outerFrame: FrameLocator;
  readonly middleFrame: FrameLocator;
  readonly innerFrame: FrameLocator;

  /** One text field per level, outermost first. */
  readonly fields: [Locator, Locator, Locator];

  constructor(page: Page) {
    super(page);
    // The page has two iframes with id "pact1"; the first one holds the nested chain.
    this.outerFrame = page.locator('iframe#pact1').first().contentFrame();
    this.middleFrame = this.outerFrame.locator('iframe#pact2').first().contentFrame();
    this.innerFrame = this.middleFrame.locator('iframe#pact3').first().contentFrame();
    this.fields = [
      this.outerFrame.locator('#inp_val'),
      this.middleFrame.locator('#jex'),
      this.innerFrame.locator('#glaf'),
    ];
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }
}
