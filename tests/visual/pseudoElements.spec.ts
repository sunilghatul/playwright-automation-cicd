import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';

const { requiredFieldMarker } = appData;

// ::before / ::after pseudo-elements have no DOM node, so they can only be read via getComputedStyle.

test('reads the required-field marker rendered by a ::before pseudo-element', async ({ registerPage }) => {
  await registerPage.open();

  const marker = await registerPage.firstNameLabel.evaluate((label) => {
    const style = window.getComputedStyle(label, '::before');
    return { content: style.getPropertyValue('content'), color: style.getPropertyValue('color') };
  });

  expect(marker).toEqual(requiredFieldMarker);
});
