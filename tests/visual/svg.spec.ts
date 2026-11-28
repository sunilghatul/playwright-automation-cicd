import { test, expect } from '@fixtures/baseTest';

test('locates SVG elements with local-name() XPath and reads their attributes', { tag: '@external' }, async ({ svgDemoPage }) => {
  await svgDemoPage.open();

  await expect(svgDemoPage.exampleSvgs.first()).toBeVisible();
  expect(await svgDemoPage.exampleCircles.count()).toBeGreaterThan(0);

  const firstCircle = svgDemoPage.exampleCircles.first();
  for (const attribute of ['cx', 'cy', 'r']) {
    await expect(firstCircle).toHaveAttribute(attribute, /\d+/);
  }
});
