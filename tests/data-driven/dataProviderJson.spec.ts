import { test, expect } from '@fixtures/baseTest';
import { readJson } from '@utils/dataReader';
import { RegisterDataRow, toRegisterUser, isYes } from '@utils/testData';
import appData from '@data/opencart.json';

const { headings } = appData;

// One test is generated per object in data/register.json. A fresh email is generated for each run.
const registrationData = readJson<RegisterDataRow[]>('data/register.json');

for (const row of registrationData) {
  test(`registers ${row.firstName} ${row.lastName} from JSON`, { tag: ['@regression'] }, async ({ registerPage, accountSuccessPage, page }) => {
    await registerPage.open();
    await registerPage.register(toRegisterUser(row), { subscribeNewsletter: isYes(row.subscribeNewsletter) });

    await expect(page).toHaveURL(accountSuccessPage.urlPattern);
    await expect(accountSuccessPage.heading).toHaveText(headings.accountCreated);
  });
}
