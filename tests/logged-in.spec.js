const { test, expect } = require('@playwright/test');

test.use({ storageState: 'auth/user.json' });

test('open the products page already logged in', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');

  const cookies = await page.context().cookies();
  console.log(cookies);

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

