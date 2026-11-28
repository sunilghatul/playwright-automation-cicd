import { test, expect } from '@fixtures/baseTest';
import { HomePage } from '@pages/HomePage';
import { CartPage } from '@pages/CartPage';
import { LoginPage } from '@pages/LoginPage';
import { generateUser } from '@utils/testData';
import { registerAccountViaApi } from '@utils/accountApi';
import appData from '@data/opencart.json';

const { products, messages, titles } = appData;

// A browser context is an isolated session (own cookies, storage, cart), like a separate incognito window.

test.describe('Browser contexts', () => {
  test('keep each session isolated: a cart in one context is empty in another', async ({ browser }) => {
    const shopperContext = await browser.newContext();
    const guestContext = await browser.newContext();

    try {
      const shopperPage = await shopperContext.newPage();
      const shopperHome = new HomePage(shopperPage);
      const shopperCart = new CartPage(shopperPage);
      const guestCart = new CartPage(await guestContext.newPage());

      await shopperHome.open();
      await shopperHome.addToCart(products.featured);
      await expect(shopperHome.successAlert).toBeVisible();

      await shopperCart.open();
      await expect(shopperCart.cartItems).toContainText(products.featured);

      await guestCart.open();
      await expect(guestCart.content).toContainText(messages.cart.empty);
    } finally {
      await shopperContext.close();
      await guestContext.close();
    }
  });

  test('let two different users be logged in at the same time', async ({ browser, request }) => {
    const firstUser = generateUser();
    const secondUser = generateUser();
    await registerAccountViaApi(request, firstUser);
    await registerAccountViaApi(request, secondUser);

    const firstContext = await browser.newContext();
    const secondContext = await browser.newContext();

    try {
      const firstPage = await firstContext.newPage();
      const secondPage = await secondContext.newPage();
      const firstLogin = new LoginPage(firstPage);
      const secondLogin = new LoginPage(secondPage);

      await firstLogin.open();
      await firstLogin.login(firstUser.email, firstUser.password);
      await secondLogin.open();
      await secondLogin.login(secondUser.email, secondUser.password);

      await expect(firstPage).toHaveTitle(titles.myAccount);
      await expect(secondPage).toHaveTitle(titles.myAccount);
    } finally {
      await firstContext.close();
      await secondContext.close();
    }
  });
});
