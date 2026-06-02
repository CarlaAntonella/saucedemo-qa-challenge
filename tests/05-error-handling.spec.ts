import { env } from '../config/env';
import { test, expect } from '../fixtures/test';

test.describe('Error Handling', () => {
  test.fixme('detectar comportamiento inconsistente en usuario error_user', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(env.errorUser);
    await inventoryPage.expectLoaded();
    await inventoryPage.addProduct('Sauce Labs Fleece Jacket');
    await expect(inventoryPage.cartBadge).toHaveText(/1|2|3/);
  });

  test('implementar waits adecuados para carga de inventario', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(env.standardUser);
    await inventoryPage.title.waitFor({ state: 'visible' });
    await inventoryPage.expectLoaded();
  });

  test('manejar errores intermitentes sin waits fijos', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(env.standardUser);
    await expect(inventoryPage.items.first()).toBeVisible();
  });

  test('reducir flaky behavior validando estado antes de continuar', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(env.standardUser);
    await inventoryPage.addProduct('Sauce Labs Onesie');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.goToCart();
    await cartPage.expectProduct('Sauce Labs Onesie');
  });
});
