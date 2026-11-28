import { test, expect } from '@fixtures/baseTest';
import { generateUser } from '@utils/testData';
import appData from '@data/opencart.json';

const { titles, headings, menuCategories, footer, demo } = appData;

// expect.soft records a failure but lets the test continue, so one run reports every broken check.

test.describe('Soft assertions', () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.open();
  });

  test('checks several page details in one pass', async ({ registerPage, page }) => {
    await expect.soft(page).toHaveTitle(titles.register);
    await expect.soft(page).toHaveURL(registerPage.urlPattern);
    await expect.soft(registerPage.heading).toHaveText(headings.register);
    await expect.soft(registerPage.header.menuCategory(menuCategories[0])).toBeVisible();
    await expect.soft(registerPage.footer.links).toHaveCount(footer.linkCount);
  });

  test('negated soft assertion: no error alert on first load', async ({ registerPage }) => {
    await expect.soft(registerPage.errorAlert).not.toBeVisible();
  });

  test('a failing soft assertion does not stop the remaining steps', async ({ registerPage, ele }, testInfo) => {
    test.fail(true, 'The first soft assertion is wrong on purpose');
    const user = generateUser();

    await expect.soft(registerPage.heading).toHaveText(demo.intentionallyWrongText, { timeout: 2_000 });

    // Still runs after the soft failure above.
    await ele.fill(registerPage.firstName, user.firstName);
    await expect(registerPage.firstName).toHaveValue(user.firstName);
    expect(testInfo.errors).toHaveLength(1);
  });
});
