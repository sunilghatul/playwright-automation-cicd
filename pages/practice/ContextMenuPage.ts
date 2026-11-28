import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** jQuery contextMenu demo: a right-click menu. */
export class ContextMenuPage extends BasePage {
  protected readonly path = practiceSites.contextMenu.url;

  readonly rightClickTarget: Locator;
  readonly menuOptions: Locator;

  constructor(page: Page) {
    super(page);
    this.rightClickTarget = page.locator('span.context-menu-one');
    this.menuOptions = page.locator('ul.context-menu-list span');
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }

  async openMenu(): Promise<void> {
    await this.rightClickTarget.click({ button: 'right' });
  }

  menuOption(name: string): Locator {
    return this.menuOptions.getByText(name, { exact: true });
  }
}
