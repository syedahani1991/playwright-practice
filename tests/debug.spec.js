const { test, expect } = require('../fixtures/test-fixtures');

test('debug practice: wrong text on purpose', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page.locator('.title')).toHaveText('Products');
});