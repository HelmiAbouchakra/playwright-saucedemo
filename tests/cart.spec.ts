import { test, expect } from '../fixtures/test';

test.describe('Cart', () => {
  test('shows the products that were added', async ({ page, loggedIn, cartPage }) => {
    await loggedIn.addToCart('Sauce Labs Backpack', 'Sauce Labs Fleece Jacket');
    await loggedIn.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Fleece Jacket']);
  });

  test('removing a product from the cart updates the list and badge', async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart('Sauce Labs Backpack', 'Sauce Labs Bike Light');
    await loggedIn.openCart();

    await cartPage.remove('Sauce Labs Backpack');

    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Bike Light']);
    await expect(loggedIn.cartBadge).toHaveText('1');
  });

  test('continue shopping returns to the product list with the cart kept', async ({ page, loggedIn, cartPage }) => {
    await loggedIn.addToCart('Sauce Labs Bolt T-Shirt');
    await loggedIn.openCart();
    await cartPage.continueShoppingButton.click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(loggedIn.cartBadge).toHaveText('1');
  });
});
