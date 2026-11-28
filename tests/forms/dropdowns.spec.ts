import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { selections } = appData.uiPages.dropdowns;

test('selects values from custom (div-based) dropdowns', async ({ customDropdownsPage }) => {
  await customDropdownsPage.open();

  for (const { placeholder, option } of selections) {
    await customDropdownsPage.select(placeholder, option);
  }

  // Each dropdown now shows its chosen option instead of the placeholder, in page order.
  await expect(customDropdownsPage.displayedValues).toContainText(selections.map((s) => s.option));
});
