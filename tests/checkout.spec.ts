import { test, expect } from '../fixtures/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CUSTOMER } from '../data/users';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart('Sauce Labs Backpack', 'Sauce Labs Bike Light');
    await loggedIn.openCart();
    await cartPage.checkout();
  });

  const requiredFields = [
    { field: 'first name', info: { lastName: CUSTOMER.lastName, postalCode: CUSTOMER.postalCode }, message: 'First Name is required' },
    { field: 'last name', info: { firstName: CUSTOMER.firstName, postalCode: CUSTOMER.postalCode }, message: 'Last Name is required' },
    { field: 'postal code', info: { firstName: CUSTOMER.firstName, lastName: CUSTOMER.lastName }, message: 'Postal Code is required' },
  ];

  for (const { field, info, message } of requiredFields) {
    test(`requires ${field}`, async ({ page, checkoutPage }) => {
      await checkoutPage.fillCustomer(info);

      await expect(checkoutPage.error).toContainText(message);
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }

  test('overview totals add up', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomer(CUSTOMER);

    const itemPrices = (await checkoutPage.itemPrices.allTextContents()).map(CheckoutPage.amount);
    const subtotal = CheckoutPage.amount((await checkoutPage.subtotal.textContent()) ?? '');
    const tax = CheckoutPage.amount((await checkoutPage.tax.textContent()) ?? '');
    const total = CheckoutPage.amount((await checkoutPage.total.textContent()) ?? '');

    const expectedSubtotal = itemPrices.reduce((sum, p) => sum + p, 0);
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  test('full purchase completes and empties the cart', async ({ page, checkoutPage, inventoryPage }) => {
    await checkoutPage.fillCustomer(CUSTOMER);
    await checkoutPage.finishButton.click();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.cartBadge).toBeHidden();

    await checkoutPage.backHomeButton.click();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
