import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/**
 * Inline SVG examples in the main content area of w3schools.
 * SVG elements live in their own XML namespace, so XPath needs local-name() to match them.
 */
export class SvgDemoPage extends BasePage {
  protected readonly path = practiceSites.svg.url;

  readonly exampleSvgs: Locator;
  readonly exampleCircles: Locator;

  constructor(page: Page) {
    super(page);
    this.exampleSvgs = page.locator(`//*[@id='main']//*[local-name()='svg']`);
    this.exampleCircles = page.locator(`//*[@id='main']//*[local-name()='svg']/*[local-name()='circle']`);
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }
}
