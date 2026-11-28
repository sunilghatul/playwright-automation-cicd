import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { dialogs, basicAuth } = practiceSites;

test.describe('JavaScript dialogs', { tag: '@external' }, () => {
  test.beforeEach(async ({ dialogsPage }) => {
    await dialogsPage.open();
  });

  test('accepts an alert', async ({ dialogsPage }) => {
    const dialog = await dialogsPage.clickAndHandleDialog(dialogsPage.alertButton, 'accept');

    expect(dialog).toEqual({ type: 'alert', message: dialogs.alertMessage });
    await expect(dialogsPage.alertResult).toHaveText(dialogs.alertHandledResult);
  });

  test('accepts a confirm', async ({ dialogsPage }) => {
    const dialog = await dialogsPage.clickAndHandleDialog(dialogsPage.confirmButton, 'accept');

    expect(dialog).toEqual({ type: 'confirm', message: dialogs.confirmMessage });
    await expect(dialogsPage.confirmReturnValue).toHaveText('true');
  });

  test('dismisses a confirm', async ({ dialogsPage }) => {
    await dialogsPage.clickAndHandleDialog(dialogsPage.confirmButton, 'dismiss');

    await expect(dialogsPage.confirmReturnValue).toHaveText('false');
  });

  test('answers a prompt', async ({ dialogsPage }) => {
    const dialog = await dialogsPage.clickAndHandleDialog(dialogsPage.promptButton, 'accept', dialogs.promptAnswer);

    expect(dialog).toEqual({ type: 'prompt', message: dialogs.promptMessage });
    await expect(dialogsPage.promptReturnValue).toHaveText(dialogs.promptAnswer);
  });
});

test.describe('HTTP basic authentication', { tag: '@external' }, () => {
  test.describe('with credentials', () => {
    test.use({ httpCredentials: { username: basicAuth.username, password: basicAuth.password } });

    test('opens the protected page', async ({ basicAuthPage }) => {
      await basicAuthPage.open();

      await expect(basicAuthPage.message).toHaveText(basicAuth.successMessage);
    });
  });

  test('is rejected with 401 without credentials', async ({ page }) => {
    const response = await page.goto(basicAuth.url);

    expect(response?.status()).toBe(401);
  });
});
