import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { headers, user, secondUser } = appData.uiPages.webTable;

test.describe('Web table', () => {
  test.beforeEach(async ({ webTablePage }) => {
    await webTablePage.open();
  });

  test('shows the expected column headers', async ({ webTablePage }) => {
    await expect(webTablePage.headers).toContainText(headers);
  });

  test('reads every cell of a user row', async ({ webTablePage }) => {
    // First cell holds the checkbox, so its text is empty.
    await expect(webTablePage.cellsOf(user.username)).toHaveText(['', user.username, user.role, user.employeeName, user.status]);
  });

  test('ticks the checkbox of specific users', async ({ webTablePage }) => {
    await webTablePage.selectUser(user.username);
    await webTablePage.selectUser(secondUser);

    await expect(webTablePage.checkboxFor(user.username)).toBeChecked();
    await expect(webTablePage.checkboxFor(secondUser)).toBeChecked();
  });
});
