import {test, expect} from '@playwright/test'
import {LoginPage} from '../page-objects/LoginPage'

test.describe('Login Page Functionality', () => {
  let loginPage: LoginPage

  test.beforeEach(async({page}) => {
    loginPage = new LoginPage(page)
    await loginPage.goto();
  });


  //Positive Test Case
  test('TC01 - Verify login with a valid email and password', async ({ page }) => {
    await loginPage.login('trentarnold@gmail.com', 'Qwerty123');

    await expect(page).toHaveURL(/dashboard/);
  });

  //Negative Test Case
  test('TC02 - Verify login with empty email and password', async ({ page }) => {
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password.');
  });

  test('TC03 - Verify login with email missing @ symbol', async ({ page }) => {
    await loginPage.login('trentarnoldgmail.com', 'Qwerty123');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password.');
  });

  test('TC04 - Verify login with an unregistered email and a valid password', async ({ page }) => {
    await loginPage.login('trentalexander@gmail.com', 'Qwerty123');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password.');
  });

  test('TC05 - Verify login with wrong password', async ({ page }) => {
    await loginPage.login('trentarnold@gmail.com', 'qwerty124');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password.');
  });
});



