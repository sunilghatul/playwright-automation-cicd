import { Page, Locator } from '@playwright/test';
import { StorePage } from './StorePage';

export class ForgottenPasswordPage extends StorePage {
  protected readonly path = 'index.php?route=account/forgotten';

  readonly email: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.email = page.locator('#input-email');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async requestPasswordReset(email: string): Promise<void> {
    await this.ele.fill(this.email, email);
    await this.ele.click(this.continueButton);
  }
}
