import { test, expect } from '@fixtures/baseTest';
import { readJson } from '@utils/dataReader';
import { LoginCredentials } from '@utils/testData';
import appData from '@data/opencart.json';

const { titles, headings } = appData;

// One test is generated per row in data/login.json.
const loginData = readJson<LoginCredentials[]>('data/login.json');

for (const credentials of loginData) {
  test(`logs in as ${credentials.email}`, { tag: ['@regression'] }, async ({ loginPage, accountPage, page }) => {
    await loginPage.open();
    await loginPage.login(credentials.email, credentials.password);

    await expect(page).toHaveTitle(titles.myAccount);
    await expect(accountPage.sectionHeadings.first()).toHaveText(headings.myAccount);
  });
}
