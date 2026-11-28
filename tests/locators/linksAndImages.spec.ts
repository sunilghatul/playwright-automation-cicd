import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { products } = appData;

test.describe('Links and images on the home page', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('has links, and every link has a non-empty href', async ({ homePage }) => {
    expect(await homePage.allLinks.count()).toBeGreaterThan(0);

    for (const link of await homePage.allLinks.all()) {
      await expect(link).toHaveAttribute('href', /.+/);
    }
  });

  test('has images with alt text, including the featured product', async ({ homePage }) => {
    expect(await homePage.imagesWithAlt.count()).toBeGreaterThan(0);
    await expect(homePage.productImage(products.featured)).toBeVisible();
  });
});
