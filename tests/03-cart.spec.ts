import { test, expect } from '../fixtures/test';

test.describe('Cart', () => {
  test.beforeEach(async ({ loginAsStandardUser }) => {
    await loginAsStandardUser;
  });

  test('agregar productos', async ({ inventoryPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('remover productos', async ({ inventoryPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.removeProduct('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('validar contador', async ({ inventoryPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('validar persistencia del carrito', async ({ inventoryPage, cartPage, page }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.expectProduct('Sauce Labs Backpack');
    await page.reload();
    await cartPage.expectProduct('Sauce Labs Backpack');
  });
});
