import { test, expect } from '@fixtures/baseTest';
import { generateUser } from '@utils/testData';

test('fills one field and types into another character by character', async ({ registerPage, ele }) => {
  const user = generateUser();
  await registerPage.open();

  await ele.fill(registerPage.firstName, user.firstName);
  await ele.pressSequentially(registerPage.lastName, user.lastName, 50);

  await expect(registerPage.firstName).toHaveValue(user.firstName);
  await expect(registerPage.lastName).toHaveValue(user.lastName);
});
