import { APIRequestContext, expect } from '@playwright/test';
import { RegisterUser } from './testData';

const REGISTER_ROUTE = 'index.php?route=account/register';
const LOGOUT_ROUTE = 'index.php?route=account/logout';

/**
 * Creates a customer account by posting the registration form directly.
 * Much faster than the UI, so tests that only need "an existing user" use this for setup.
 */
export async function registerAccountViaApi(request: APIRequestContext, user: RegisterUser): Promise<void> {
  // A successful registration logs the session in, and a logged-in session cannot register again.
  // Logging out first lets the same request context create several users.
  await request.get(LOGOUT_ROUTE);

  const response = await request.post(REGISTER_ROUTE, {
    form: {
      firstname: user.firstName,
      lastname: user.lastName,
      email: user.email,
      telephone: user.telephone,
      password: user.password,
      confirm: user.password,
      newsletter: '0',
      agree: '1',
    },
  });
  expect(response.url(), `account for ${user.email} should be created`).toContain('route=account/success');
}
