import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/**
 * Elements inside a shadow root, including an iframe, on selectorshub.com.
 * Playwright's CSS locators pierce open shadow roots automatically; XPath does not.
 */
export class ShadowDomPage extends BasePage {
  protected readonly path = practiceSites.shadowDom.url;

  readonly pizzaInput: Locator;
  readonly crushNameInput: Locator;

  constructor(page: Page) {
    super(page);
    this.pizzaInput = page.locator('#pizza');
    this.crushNameInput = page.locator('iframe#pact1').contentFrame().locator('#jex');
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }

  /** True when the pizza field really lives inside a shadow root. */
  async isPizzaInputInShadowDom(): Promise<boolean> {
    return this.pizzaInput.evaluate((element) => element.getRootNode() instanceof ShadowRoot);
  }
}
