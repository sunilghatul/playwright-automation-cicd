import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

export class DragAndDropPage extends BasePage {
  protected readonly path = practiceSites.dragAndDrop.url;

  readonly source: Locator;
  readonly target: Locator;
  readonly resultMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.source = page.locator('#draggable');
    this.target = page.locator('#droppable');
    this.resultMessage = page.locator('#drop-message');
  }

  /** Drags the source onto the target. Retries if the page's drop handler was not attached yet. */
  async dragSourceToTarget(expectedMessage: string): Promise<void> {
    await expect(async () => {
      await this.source.dragTo(this.target);
      await expect(this.resultMessage).toHaveText(expectedMessage, { timeout: 2_000 });
    }).toPass({ timeout: 15_000 });
  }
}
