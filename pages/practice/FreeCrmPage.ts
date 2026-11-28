import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import practiceSites from '@data/practiceSites.json';

export type CrmContact = typeof practiceSites.freeCrm.contact;

/** FreeCRM classic: login, then the New Contact form with several <select> dropdowns. */
export class FreeCrmPage extends BasePage {
  protected readonly path = practiceSites.freeCrm.url;

  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly contactsMenu: Locator;
  readonly newContactLink: Locator;
  readonly titleSelect: Locator;
  readonly firstName: Locator;
  readonly middleInitial: Locator;
  readonly lastName: Locator;
  readonly suffixSelect: Locator;
  readonly selectedSuffix: Locator;
  readonly addressTypeSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[type="submit"]');
    this.contactsMenu = page.getByTitle('Contacts');
    this.newContactLink = page.getByTitle('New Contact');
    this.titleSelect = page.getByTitle('title');
    this.firstName = page.locator('input[name="first_name"]');
    this.middleInitial = page.locator('input[name="middle_initial"]');
    this.lastName = page.locator('input[name="surname"]');
    this.suffixSelect = page.locator('select[name="suffix"]');
    this.selectedSuffix = this.suffixSelect.locator('option:checked');
    this.addressTypeSelect = page.locator(`//table[@class='addressFormTable']/tbody/tr[2]/td[2]/select[@name='type']`);
  }

  async login(username: string, password: string): Promise<void> {
    await this.ele.fill(this.username, username);
    await this.ele.fill(this.password, password);
    await this.ele.click(this.loginButton);
  }

  async openNewContactForm(): Promise<void> {
    await this.ele.hover(this.contactsMenu);
    await this.ele.click(this.newContactLink);
  }

  async fillContact(contact: CrmContact): Promise<void> {
    await this.ele.selectByLabel(this.titleSelect, contact.title);
    await this.ele.fill(this.firstName, contact.firstName);
    await this.ele.fill(this.middleInitial, contact.middleInitial);
    await this.ele.fill(this.lastName, contact.lastName);
    await this.ele.selectByLabel(this.suffixSelect, contact.suffix);
    await this.ele.selectByLabel(this.addressTypeSelect, contact.addressType);
  }
}
