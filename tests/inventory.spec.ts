import { test, expect } from '../fixtures/test';
import { USERS } from '../data/users';

test.describe('Product list', () => {
  test('sorts products by name A to Z and Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('az');
    const az = await loggedIn.names();
    expect(az).toEqual([...az].sort((a, b) => a.localeCompare(b)));

    await loggedIn.sortBy('za');
    const za = await loggedIn.names();
    expect(za).toEqual([...az].reverse());
  });

  test('sorts products by price low to high and high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const lohi = await loggedIn.prices();
    expect(lohi).toEqual([...lohi].sort((a, b) => a - b));

    await loggedIn.sortBy('hilo');
    const hilo = await loggedIn.prices();
    expect(hilo).toEqual([...hilo].sort((a, b) => b - a));
  });

  test('adding and removing products updates the cart badge', async ({ loggedIn }) => {
    await expect(loggedIn.cartBadge).toBeHidden();

    await loggedIn.addToCart('Sauce Labs Backpack', 'Sauce Labs Bike Light');
    await expect(loggedIn.cartBadge).toHaveText('2');
    await expect(loggedIn.removeButton('Sauce Labs Backpack')).toBeVisible();

    await loggedIn.removeButton('Sauce Labs Backpack').click();
    await expect(loggedIn.cartBadge).toHaveText('1');
    await expect(loggedIn.addToCartButton('Sauce Labs Backpack')).toBeVisible();
  });

  test('cart contents survive a page reload', async ({ page, loggedIn }) => {
    await loggedIn.addToCart('Sauce Labs Onesie');
    await page.reload();

    await expect(loggedIn.cartBadge).toHaveText('1');
  });

  test('every product has its own image', async ({ loggedIn }) => {
    const sources = await loggedIn.items.locator('img').evaluateAll((imgs) =>
      imgs.map((img) => (img as HTMLImageElement).getAttribute('src')),
    );
    expect(new Set(sources).size).toBe(sources.length);
  });
});

test.describe('Known bugs found with problem_user', () => {
  test('problem_user sees the same image for every product', async ({ loginPage, inventoryPage }) => {
    test.info().annotations.push({
      type: 'bug',
      description: 'All products show the same placeholder image for problem_user.',
    });
    test.fail(); // Documents a real defect: remove once the bug is fixed.

    await loginPage.goto();
    await loginPage.login(USERS.problem);

    const sources = await inventoryPage.items.locator('img').evaluateAll((imgs) =>
      imgs.map((img) => (img as HTMLImageElement).getAttribute('src')),
    );
    expect(new Set(sources).size).toBe(sources.length);
  });
});
