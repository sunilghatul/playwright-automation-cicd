import { test, expect } from '@fixtures/baseTest';

// Cricbuzz usually answers automated browsers with "Access Denied" or does not respond;
// the test skips itself when that happens.

test('lists live-score links for current matches', { tag: '@external' }, async ({ cricbuzzPage }) => {
  const reachable = await cricbuzzPage.openIfReachable();
  test.skip(!reachable, 'Cricbuzz blocked this automated browser or did not respond');

  await expect.poll(() => cricbuzzPage.matchLinks.count()).toBeGreaterThan(0);
});
