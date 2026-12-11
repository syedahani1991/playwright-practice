const { test, expect } = require('../fixtures/test-fixtures');

test('login using the loginPage fixture', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
});