import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { shadowDom } = practiceSites;

test('fills fields inside a shadow root and inside an iframe within it', { tag: '@external' }, async ({ shadowDomPage }) => {
  await shadowDomPage.open();

  expect(await shadowDomPage.isPizzaInputInShadowDom()).toBe(true);

  await shadowDomPage.pizzaInput.fill(shadowDom.pizza);
  await shadowDomPage.crushNameInput.fill(shadowDom.crushName);

  await expect(shadowDomPage.pizzaInput).toHaveValue(shadowDom.pizza);
  await expect(shadowDomPage.crushNameInput).toHaveValue(shadowDom.crushName);
});
