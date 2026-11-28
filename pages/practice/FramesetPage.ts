import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** Classic <frameset> page on londonfreelance.org. */
export class FramesetPage extends BasePage {
  protected readonly path = practiceSites.frameset.url;

  readonly frameElements: Locator;

  constructor(page: Page) {
    super(page);
    this.frameElements = page.locator('frame');
  }
}
