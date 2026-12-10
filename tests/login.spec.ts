import { test, expect } from '../fixtures/test';
import { USERS } from '../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in and sees the product list', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked-out user gets a clear error', async ({ page, loginPage }) => {
    await loginPage.login(USERS.lockedOut);

    await expect(loginPage.error).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login(USERS.standard, 'wrong_password');

    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  const missingFields = [
    { case: 'empty username', user: '', password: 'secret_sauce', message: 'Username is required' },
    { case: 'empty password', user: USERS.standard, password: '', message: 'Password is required' },
  ];

  for (const { case: name, user, password, message } of missingFields) {
    test(`shows validation error for ${name}`, async ({ loginPage }) => {
      await loginPage.login(user, password);
      await expect(loginPage.error).toContainText(message);
    });
  }

  test('inventory page cannot be opened without logging in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL('/');
    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in");
  });

  test('user can log out', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard);
    await inventoryPage.logout();

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
