import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** Multiple-file input demo on davidwalsh.name. */
export class MultipleFileUploadPage extends BasePage {
  protected readonly path = practiceSites.fileUpload.multipleUrl;

  readonly fileInput: Locator;

  constructor(page: Page) {
    super(page);
    this.fileInput = page.locator('#filesToUpload');
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }

  /** Names of the files currently selected in the input, read from the browser. */
  async selectedFileNames(): Promise<string[]> {
    return this.fileInput.evaluate((input: HTMLInputElement) => Array.from(input.files ?? []).map((file) => file.name));
  }
}
