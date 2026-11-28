import { test, expect } from '@fixtures/baseTest';
import practiceSites from '@data/practiceSites.json';

const { frameset } = practiceSites;

test('finds all frames of a <frameset> page and reaches them by name', { tag: '@external' }, async ({ framesetPage, page }) => {
  await framesetPage.open();

  await expect(framesetPage.frameElements).toHaveCount(frameset.frameCount);
  for (const name of frameset.frameNames) {
    expect(page.frame({ name }), `frame "${name}" should exist`).not.toBeNull();
  }
});
