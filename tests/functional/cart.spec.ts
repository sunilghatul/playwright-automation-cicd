import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { products, titles, messages } = appData;

test.describe('Shopping cart', () => {
  test('shows an empty-cart message for a new visitor', { tag: ['@negative'] }, async ({ cartPage, page }) => {
    await cartPage.open();

    await expect(page).toHaveTitle(titles.cart);
    await expect(cartPage.content).toContainText(messages.cart.empty);
  });

  test('adds a featured product to the cart', { tag: ['@smoke', '@positive'] }, async ({ homePage, cartPage }) => {
    await homePage.open();
    await homePage.addToCart(products.featured);

    await expect(homePage.successAlert).toContainText(
      messages.cart.addedPrefix + products.featured + messages.cart.addedSuffix,
    );

    await cartPage.open();
    await expect(cartPage.cartItems).toContainText(products.featured);
  });
});
