import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';
import { RegisterUser } from '@utils/testData';

/** Form field ids on the registration page (used as #input-<field>). */
export type RegisterField = 'firstname' | 'lastname' | 'email' | 'telephone' | 'password' | 'confirm';

export type RegisterOptions = {
  /** Defaults to the user's password. Set a different value to test a mismatch. */
  confirmPassword?: string;
  /** Defaults to true. Set false to test the privacy-policy validation. */
  agreePrivacyPolicy?: boolean;
  /** Defaults to false (the page's own default). */
  subscribeNewsletter?: boolean;
};

export class RegisterPage extends StorePage {
  protected readonly path = 'index.php?route=account/register';

  /** Its ::before pseudo-element renders the red "* " required marker. */
  readonly firstNameLabel: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly telephone: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly newsletterYes: Locator;
  readonly newsletterNo: Locator;
  readonly privacyPolicyCheckbox: Locator;
  readonly continueButton: Locator;
  readonly fieldErrors: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameLabel = page.locator('label[for="input-firstname"]');
    this.firstName = page.locator('#input-firstname');
    this.lastName = page.locator('#input-lastname');
    this.email = page.locator('#input-email');
    this.telephone = page.locator('#input-telephone');
    this.password = page.locator('#input-password');
    this.confirmPassword = page.locator('#input-confirm');
    this.newsletterYes = page.locator('input[name="newsletter"][value="1"]');
    this.newsletterNo = page.locator('input[name="newsletter"][value="0"]');
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.fieldErrors = page.locator('.text-danger');
    this.heading = page.locator('#content h1');
  }

  /** Validation message shown under a specific field. */
  fieldError(field: RegisterField): Locator {
    return this.page.locator(`#input-${field} + .text-danger`);
  }

  async fillForm(user: RegisterUser, options: RegisterOptions = {}): Promise<void> {
    const { confirmPassword = user.password, agreePrivacyPolicy = true, subscribeNewsletter = false } = options;

    await this.ele.fill(this.firstName, user.firstName);
    await this.ele.fill(this.lastName, user.lastName);
    await this.ele.fill(this.email, user.email);
    await this.ele.fill(this.telephone, user.telephone);
    await this.ele.fill(this.password, user.password);
    await this.ele.fill(this.confirmPassword, confirmPassword);
    await (subscribeNewsletter ? this.newsletterYes : this.newsletterNo).check();
    if (agreePrivacyPolicy) {
      await this.privacyPolicyCheckbox.check();
    }
  }

  async submit(): Promise<void> {
    await this.ele.click(this.continueButton);
  }

  async register(user: RegisterUser, options: RegisterOptions = {}): Promise<void> {
    await this.fillForm(user, options);
    await this.submit();
  }

  /** True when the browser's own type="email" validation rejects the current value. */
  async isEmailFormatRejectedByBrowser(): Promise<boolean> {
    return this.email.evaluate((input: HTMLInputElement) => input.validity.typeMismatch);
  }
}
