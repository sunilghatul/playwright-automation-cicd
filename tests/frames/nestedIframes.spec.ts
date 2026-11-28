import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { values } = practiceSites.nestedIframes;

test('fills a field in each of three nested iframes', { tag: '@external' }, async ({ nestedIframesPage }) => {
  await nestedIframesPage.open();

  for (const [level, field] of nestedIframesPage.fields.entries()) {
    await field.fill(values[level]);
  }

  for (const [level, field] of nestedIframesPage.fields.entries()) {
    await expect(field).toHaveValue(values[level]);
  }
});
