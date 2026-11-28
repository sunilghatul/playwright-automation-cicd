import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';

export class LoginPage extends StorePage {
  protected readonly path = 'index.php?route=account/login';

  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly forgottenPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.email = page.locator('#input-email');
    this.password = page.locator('#input-password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.forgottenPasswordLink = page.locator('#content').getByRole('link', { name: 'Forgotten Password' });
  }

  async login(email: string, password: string): Promise<void> {
    await this.ele.fill(this.email, email);
    await this.ele.fill(this.password, password);
    await this.ele.click(this.loginButton);
  }

  async goToForgottenPassword(): Promise<void> {
    await this.ele.click(this.forgottenPasswordLink);
  }
}
