import { test, expect } from '@fixtures/baseTest';
import { ENV } from '@config/env';
import practiceSites from '@data/practiceSites.json';

const { contact } = practiceSites.freeCrm;

// Needs a FreeCRM account: set CRM_USERNAME and CRM_PASSWORD in .env. Skipped otherwise.

test('fills a new contact form with text fields and <select> dropdowns', { tag: '@external' }, async ({ freeCrmPage }) => {
  test.skip(!ENV.crmUsername || !ENV.crmPassword, 'Set CRM_USERNAME and CRM_PASSWORD in .env to run this test');

  await freeCrmPage.open();
  await freeCrmPage.login(ENV.crmUsername, ENV.crmPassword);
  await freeCrmPage.openNewContactForm();
  await freeCrmPage.fillContact(contact);

  await expect(freeCrmPage.firstName).toHaveValue(contact.firstName);
  await expect(freeCrmPage.lastName).toHaveValue(contact.lastName);
  await expect(freeCrmPage.selectedSuffix).toHaveText(contact.suffix);
});
