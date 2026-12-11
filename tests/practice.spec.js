const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');


test('Loginpage: SauceDemo', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('https://www.saucedemo.com');
  await loginPage.usernameInput.fill('standard_user');
  await loginPage.passwordInput.fill('secret_sauce');
  await loginPage.loginButton.click();

  await expect(page).toHaveURL(/inventory/);

});
  
  test('login fails with a wrong password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');

  await expect(page.locator('[data-test="error"]')).toBeVisible();



   
});