import { test, expect } from '@fixtures/baseTest';
import appData from '@data/opencart.json';
import practiceSites from '@data/practiceSites.json';

const { contextMenu, dragAndDrop } = practiceSites;
const { menuCategories } = appData;

test.describe('Mouse actions', () => {
  test('hover opens a menu dropdown', async ({ homePage, ele }) => {
    await homePage.open();

    await ele.hover(homePage.header.menuCategory(menuCategories[0]));

    await expect(homePage.header.menuDropdown(menuCategories[0])).toBeVisible();
  });

  test('right click opens a context menu and an option can be chosen', { tag: '@external' }, async ({ contextMenuPage }) => {
    await contextMenuPage.open();

    await contextMenuPage.openMenu();
    await expect(contextMenuPage.menuOptions).toHaveText(contextMenu.options);

    const dialog = await contextMenuPage.clickAndHandleDialog(contextMenuPage.menuOption(contextMenu.optionToClick), 'accept');
    expect(dialog.message).toBe(contextMenu.clickedAlert);
  });

  test('drag and drop moves an element onto a target', { tag: '@external' }, async ({ dragAndDropPage }) => {
    await dragAndDropPage.open();

    await dragAndDropPage.dragSourceToTarget(dragAndDrop.successMessage);

    await expect(dragAndDropPage.resultMessage).toHaveText(dragAndDrop.successMessage);
  });
});
