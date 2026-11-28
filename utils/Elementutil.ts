import { Page, Locator } from '@playwright/test';

/** A CSS/XPath selector string or a ready-made Playwright locator (getByRole, getByLabel, ...). */
export type FlexibleLocator = string | Locator;

/**
 * Thin wrapper around common Playwright element actions.
 *
 * Accepts either a selector string or a Locator, applies a default timeout,
 * and logs each action so test output reads like a step-by-step trace.
 */
export class Elementutil {
  private readonly page: Page;
  private readonly defaultTimeout: number;

  constructor(page: Page, timeout: number = 30_000) {
    this.page = page;
    this.defaultTimeout = timeout;
  }

  /**
   * Converts a selector string to a Locator; returns a Locator unchanged.
   */
  getLocator(locator: FlexibleLocator): Locator {
    return typeof locator === 'string' ? this.page.locator(locator) : locator;
  }

  /** Human-readable name of a locator, for logs. */
  private describe(locator: FlexibleLocator): string {
    return typeof locator === 'string' ? locator : String(locator);
  }

  private log(message: string): void {
    console.log(`[Elementutil] ${message}`);
  }

  // ========================== Actions ==========================

  /** Clicks the element. */
  async click(locator: FlexibleLocator): Promise<void> {
    await this.getLocator(locator).click({ timeout: this.defaultTimeout });
    this.log(`clicked ${this.describe(locator)}`);
  }

  /** Double-clicks the element. */
  async doubleClick(locator: FlexibleLocator): Promise<void> {
    await this.getLocator(locator).dblclick({ timeout: this.defaultTimeout });
    this.log(`double-clicked ${this.describe(locator)}`);
  }

  /** Clears the field and fills it with the text. */
  async fill(locator: FlexibleLocator, text: string): Promise<void> {
    await this.getLocator(locator).fill(text, { timeout: this.defaultTimeout });
    this.log(`filled ${this.describe(locator)}`);
  }

  /** Types the text one key at a time, like a real user. */
  async pressSequentially(locator: FlexibleLocator, text: string, delay: number = 100): Promise<void> {
    await this.getLocator(locator).pressSequentially(text, { delay, timeout: this.defaultTimeout });
    this.log(`typed into ${this.describe(locator)}`);
  }

  /** Hovers over the element. */
  async hover(locator: FlexibleLocator): Promise<void> {
    await this.getLocator(locator).hover({ timeout: this.defaultTimeout });
    this.log(`hovered ${this.describe(locator)}`);
  }

  // ========================== Read values ==========================

  /** Returns the element's textContent (includes hidden text). */
  async getText(locator: FlexibleLocator): Promise<string | null> {
    const text = await this.getLocator(locator).textContent({ timeout: this.defaultTimeout });
    this.log(`text of ${this.describe(locator)}: "${text}"`);
    return text;
  }

  /** Returns the element's rendered (visible) text, trimmed. */
  async getInnerText(locator: FlexibleLocator): Promise<string> {
    const innerText = await this.getLocator(locator).innerText({ timeout: this.defaultTimeout });
    this.log(`inner text of ${this.describe(locator)}: "${innerText}"`);
    return innerText.trim();
  }

  /** Returns the rendered text of every element the locator matches. */
  async getAllInnerTexts(locator: FlexibleLocator): Promise<string[]> {
    const allText = await this.getLocator(locator).allInnerTexts();
    this.log(`${allText.length} texts found for ${this.describe(locator)}`);
    return allText;
  }

  /** Returns the value of the given attribute, or null when absent. */
  async getAttributeValue(locator: FlexibleLocator, attributeName: string): Promise<string | null> {
    return this.getLocator(locator).getAttribute(attributeName, { timeout: this.defaultTimeout });
  }

  /** Returns the current value of an input, textarea or select. */
  async getInputValue(locator: FlexibleLocator): Promise<string> {
    const value = await this.getLocator(locator).inputValue({ timeout: this.defaultTimeout });
    this.log(`input value of ${this.describe(locator)}: "${value}"`);
    return value;
  }

  // ========================== Visibility & state ==========================

  /** Waits until the element is visible. Returns false instead of throwing on timeout. */
  async waitForElementVisible(locator: FlexibleLocator, timeout: number = 5_000): Promise<boolean> {
    try {
      await this.getLocator(locator).waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /** Waits until the element is attached to the DOM. Returns false instead of throwing on timeout. */
  async isElementAttached(locator: FlexibleLocator, timeout: number = 5_000): Promise<boolean> {
    try {
      await this.getLocator(locator).waitFor({ state: 'attached', timeout });
      return true;
    } catch {
      return false;
    }
  }

  async isHidden(locator: FlexibleLocator): Promise<boolean> {
    return this.getLocator(locator).isHidden();
  }

  async isEnabled(locator: FlexibleLocator): Promise<boolean> {
    return this.getLocator(locator).isEnabled({ timeout: this.defaultTimeout });
  }

  async isDisabled(locator: FlexibleLocator): Promise<boolean> {
    return this.getLocator(locator).isDisabled({ timeout: this.defaultTimeout });
  }

  /**
   * Hard wait. Prefer web-first assertions or waitForElementVisible;
   * use this only for demos or genuinely time-based behaviour.
   */
  async sleep(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
    this.log(`waited ${timeout} ms`);
  }

  // ========================== Dropdowns ==========================

  async selectByLabel(locator: FlexibleLocator, label: string): Promise<void> {
    await this.getLocator(locator).selectOption({ label }, { timeout: this.defaultTimeout });
    this.log(`selected "${label}" in ${this.describe(locator)}`);
  }

  async selectByValue(locator: FlexibleLocator, value: string): Promise<void> {
    await this.getLocator(locator).selectOption({ value }, { timeout: this.defaultTimeout });
    this.log(`selected value "${value}" in ${this.describe(locator)}`);
  }

  async selectByIndex(locator: FlexibleLocator, index: number): Promise<void> {
    await this.getLocator(locator).selectOption({ index }, { timeout: this.defaultTimeout });
    this.log(`selected index ${index} in ${this.describe(locator)}`);
  }

  // ========================== Page info ==========================

  async getTitle(): Promise<string> {
    const title = await this.page.title();
    this.log(`page title: "${title}"`);
    return title;
  }

  getUrl(): string {
    const url = this.page.url();
    this.log(`page url: ${url}`);
    return url;
  }
}
