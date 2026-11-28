import { test, expect } from '@fixtures/baseTest';
import { generateUser } from '@utils/testData';
import appData from '@data/opencart.json';

const { titles, headings, accountMenuLinks, search } = appData;

// Playwright auto-waits before every action (attached, visible, stable, enabled) and every
// web-first assertion retries until the expect timeout. Explicit waits are for everything else.

test.describe('Waits', () => {
  test('explicit wait for an element state before acting', async ({ registerPage, ele }) => {
    const user = generateUser();
    await registerPage.open();

    await registerPage.firstName.waitFor({ state: 'visible', timeout: 5_000 });
    await ele.fill(registerPage.firstName, user.firstName);

    await expect(registerPage.firstName).toHaveValue(user.firstName);
  });

  test('web-first assertions wait automatically', async ({ registerPage }) => {
    await registerPage.open({ waitUntil: 'commit' });

    // goto returned before the page rendered; the assertion keeps retrying until the heading appears.
    await expect(registerPage.heading).toHaveText(headings.register);
  });

  test('waits for page load states', async ({ registerPage, page }) => {
    await registerPage.open({ waitUntil: 'commit' });

    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('load');
    await expect(page).toHaveTitle(titles.register);
  });

  test('waits for the URL after a navigation', async ({ registerPage, loginPage, page }) => {
    await registerPage.open();

    await registerPage.accountMenuLink(accountMenuLinks[0]).click();
    await page.waitForURL(loginPage.urlPattern);

    await expect(page).toHaveTitle(titles.login);
  });

  test('waits for a network response triggered by an action', async ({ homePage, searchResultsPage, page }) => {
    await homePage.open();

    const searchResponse = page.waitForResponse((response) => searchResultsPage.urlPattern.test(response.url()));
    await homePage.header.search(search.validTerm);

    expect((await searchResponse).ok()).toBe(true);
  });
});
