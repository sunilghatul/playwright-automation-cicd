import { test, expect } from '@fixtures/baseTest';
import { generateUser } from '@utils/testData';
import appData from '@data/opencart.json';

const { headings, menuCategories } = appData;

// Exercises the Elementutil wrapper directly. Locators come from the page objects.

test('registers a user using only Elementutil actions', async ({ ele, registerPage, accountSuccessPage }) => {
  const user = generateUser();
  await registerPage.open();

  expect(await ele.getInputValue(registerPage.firstName)).toBe('');
  await ele.fill(registerPage.firstName, user.firstName);
  expect(await ele.getInputValue(registerPage.firstName)).toBe(user.firstName);

  await ele.fill(registerPage.lastName, user.lastName);
  await ele.fill(registerPage.email, user.email);
  await ele.fill(registerPage.telephone, user.telephone);
  await ele.fill(registerPage.password, user.password);
  await ele.pressSequentially(registerPage.confirmPassword, user.password, 50);
  await ele.click(registerPage.newsletterYes);
  await ele.click(registerPage.privacyPolicyCheckbox);

  expect(await ele.waitForElementVisible(registerPage.continueButton)).toBe(true);
  expect(await ele.isEnabled(registerPage.continueButton)).toBe(true);
  await ele.click(registerPage.continueButton);

  await expect(accountSuccessPage.heading).toHaveText(headings.accountCreated);
  expect(await ele.getTitle()).toBe(headings.accountCreated);
  expect(ele.getUrl()).toMatch(accountSuccessPage.urlPattern);
});

test('reads menu text and hovers using Elementutil', async ({ ele, homePage }) => {
  await homePage.open();
  const firstCategory = homePage.header.menuCategory(menuCategories[0]);

  expect(await ele.isElementAttached(firstCategory)).toBe(true);
  await ele.hover(firstCategory);

  expect(await ele.getText(firstCategory)).toContain(menuCategories[0]);
  expect(await ele.getAllInnerTexts(homePage.header.menuCategories)).toEqual(menuCategories);
  expect((await ele.getAllInnerTexts(homePage.header.menuDropdownLinks)).length).toBeGreaterThan(0);
});
