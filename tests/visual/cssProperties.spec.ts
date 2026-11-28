import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { contactSalesButtonColors } = practiceSites.orangeHrm;

test('checks the computed colours of a button', { tag: '@external' }, async ({ orangeHrmContactPage }) => {
  await orangeHrmContactPage.open();

  await expect(orangeHrmContactPage.contactSalesButton).toHaveCSS('background-color', contactSalesButtonColors.background);
  await expect(orangeHrmContactPage.contactSalesButton).toHaveCSS('color', contactSalesButtonColors.text);
});
