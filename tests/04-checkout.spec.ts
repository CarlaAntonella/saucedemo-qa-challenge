import { test, expect } from '../fixtures/test';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginAsStandardUser, inventoryPage, cartPage }) => {
    await loginAsStandardUser;
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.checkout();
  });

  test('flujo completo', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Carla', 'Garcia', '6000');
    await checkoutPage.continue();
    await expect(checkoutPage.total).toContainText('Total:');
    await checkoutPage.finish();
    await checkoutPage.expectCompleted();
  });

  test('validaciones obligatorias', async ({ checkoutPage }) => {
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('cancelación de checkout', async ({ checkoutPage, page }) => {
    await checkoutPage.cancelButton.click();
    await expect(page).toHaveURL(/cart.html/);
  });

  test('validación final de total mayor a cero', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Carla', 'Garcia', '6000');
    await checkoutPage.continue();
    await expect(checkoutPage.total).not.toContainText('Total: $0.00');
  });
});
