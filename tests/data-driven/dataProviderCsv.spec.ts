import { test, expect } from '@fixtures/baseTest';
import { readCsv } from '@utils/dataReader';
import { RegisterDataRow, toRegisterUser, isYes } from '@utils/testData';
import appData from '@data/opencart.json';

const { headings } = appData;

// One test is generated per row in data/register.csv. A fresh email is generated for each run.
const registrationData = readCsv<RegisterDataRow>('data/register.csv');

for (const row of registrationData) {
  test(`registers ${row.firstName} ${row.lastName} from CSV`, { tag: ['@regression'] }, async ({ registerPage, accountSuccessPage, page }) => {
    await registerPage.open();
    await registerPage.register(toRegisterUser(row), { subscribeNewsletter: isYes(row.subscribeNewsletter) });

    await expect(page).toHaveURL(accountSuccessPage.urlPattern);
    await expect(accountSuccessPage.heading).toHaveText(headings.accountCreated);
  });
}
