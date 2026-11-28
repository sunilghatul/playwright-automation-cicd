import { Page, Locator } from '@playwright/test';
import { Elementutil } from '@utils/Elementutil';

/**
 * Parent of every page object, for any site.
 *
 * Holds the Playwright page and the Elementutil wrapper, and knows how to open
 * itself from `path`: a route relative to baseURL, or an absolute URL for other sites.
 */
export abstract class BasePage {
  protected readonly ele: Elementutil;

  /** Route relative to baseURL (e.g. "index.php?route=account/login") or an absolute URL. */
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {
    this.ele = new Elementutil(page);
  }

  /** Opens the page. Accepts Playwright's goto options, e.g. { referer } or { waitUntil }. */
  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await this.page.goto(this.path, options);
  }

  /** Matches this page's URL, for `expect(page).toHaveURL(somePage.urlPattern)`. */
  get urlPattern(): RegExp {
    return new RegExp(this.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  }

  /**
   * Clicks an element that opens a JavaScript dialog (alert / confirm / prompt),
   * accepts or dismisses it, and returns what the dialog showed.
   * The handler is registered before the click, so the page never blocks on an unhandled dialog.
   */
  async clickAndHandleDialog(target: Locator, action: 'accept' | 'dismiss', promptText?: string): Promise<DialogInfo> {
    const handled = new Promise<DialogInfo>((resolve) => {
      this.page.once('dialog', async (dialog) => {
        const info = { type: dialog.type(), message: dialog.message() };
        await (action === 'accept' ? dialog.accept(promptText) : dialog.dismiss());
        resolve(info);
      });
    });
    await this.ele.click(target);
    return handled;
  }
}

export type DialogInfo = { type: string; message: string };
