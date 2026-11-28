import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

/** Single-file upload form on practice.expandtesting.com. */
export class FileUploadPage extends BasePage {
  protected readonly path = practiceSites.fileUpload.url;

  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly resultHeading: Locator;
  readonly uploadedFiles: Locator;

  constructor(page: Page) {
    super(page);
    this.fileInput = page.locator('#fileInput');
    this.uploadButton = page.locator('#fileSubmit');
    this.resultHeading = page.locator('h1');
    this.uploadedFiles = page.locator('#uploaded-files');
  }

  async open(options?: Parameters<Page['goto']>[1]): Promise<void> {
    await super.open({ waitUntil: 'domcontentloaded', ...options });
  }

  async upload(files: Parameters<Locator['setInputFiles']>[0]): Promise<void> {
    await this.fileInput.setInputFiles(files);
    await this.ele.click(this.uploadButton);
  }
}
