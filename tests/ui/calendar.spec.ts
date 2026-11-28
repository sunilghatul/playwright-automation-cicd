import { test, expect } from '@fixtures/baseTest';
import { futureDate, toUsDate } from '@utils/dateUtils';
import practiceSites from '@data/practiceSites.json';

const { calendar } = practiceSites;

// WebKit on Windows rejects the SSL certificate of code.jquery.com, where this page loads its
// date picker script from. Ignoring HTTPS errors for this spec lets the script load in every browser.
test.use({ ignoreHTTPSErrors: true });

test('selects a date several months ahead in the date picker', { tag: '@external' }, async ({ datePickerPage }) => {
  // Relative to today, so the test never falls into the past.
  const target = futureDate(calendar.monthsAhead, calendar.day);

  await datePickerPage.open();
  await datePickerPage.selectDate(target);

  await expect(datePickerPage.dateInput).toHaveValue(toUsDate(target));
});
