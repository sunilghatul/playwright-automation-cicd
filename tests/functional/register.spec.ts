import { test, expect } from '@fixtures/baseTest';
import { generateUser } from '@utils/testData';
import { registerAccountViaApi } from '@utils/accountApi';
import appData from '@data/opencart.json';

const { titles, headings, invalidInputs } = appData;
const messages = appData.messages.register;

// @creates-data: these tests register new accounts, so the PROD stage skips this file.
test.describe('Registration', { tag: '@creates-data' }, () => {
  test.beforeEach(async ({ registerPage, page }) => {
    await registerPage.open();
    await expect(page).toHaveTitle(titles.register);
  });

  test('registers a new account with valid details', { tag: ['@smoke', '@positive'] }, async ({ registerPage, accountSuccessPage, page }) => {
    await registerPage.register(generateUser());

    await expect(page).toHaveURL(accountSuccessPage.urlPattern);
    await expect(accountSuccessPage.heading).toHaveText(headings.accountCreated);
  });

  test('shows a validation error for every required field when the form is empty', { tag: ['@negative'] }, async ({ registerPage }) => {
    await registerPage.submit();

    await expect(registerPage.fieldErrors).toHaveText([
      messages.firstNameRequired,
      messages.lastNameRequired,
      messages.emailInvalid,
      messages.telephoneRequired,
      messages.passwordLength,
    ]);
    await expect(registerPage.errorAlert).toContainText(messages.privacyPolicyRequired);
  });

  test('blocks submission of an invalid email format', { tag: ['@negative'] }, async ({ registerPage, page }) => {
    // The email field is type="email", so the browser itself blocks the submit before the server sees it.
    await registerPage.register(generateUser({ email: invalidInputs.email }));

    expect(await registerPage.isEmailFormatRejectedByBrowser()).toBe(true);
    await expect(page).toHaveURL(registerPage.urlPattern);
  });

  test('rejects a password confirmation that does not match', { tag: ['@negative'] }, async ({ registerPage }) => {
    await registerPage.register(generateUser(), { confirmPassword: invalidInputs.mismatchedPassword });

    await expect(registerPage.fieldError('confirm')).toHaveText(messages.passwordMismatch);
  });

  test('rejects a password shorter than 4 characters', { tag: ['@negative'] }, async ({ registerPage }) => {
    await registerPage.register(generateUser({ password: invalidInputs.shortPassword }));

    await expect(registerPage.fieldError('password')).toHaveText(messages.passwordLength);
  });

  test('requires the privacy policy to be accepted', { tag: ['@negative'] }, async ({ registerPage, page }) => {
    await registerPage.register(generateUser(), { agreePrivacyPolicy: false });

    await expect(registerPage.errorAlert).toContainText(messages.privacyPolicyRequired);
    await expect(page).toHaveURL(registerPage.urlPattern);
  });

  test('rejects an email address that is already registered', { tag: ['@negative'] }, async ({ registerPage, request }) => {
    const existingUser = generateUser();
    await registerAccountViaApi(request, existingUser);

    await registerPage.register(existingUser);

    await expect(registerPage.errorAlert).toContainText(messages.emailAlreadyRegistered);
  });
});
