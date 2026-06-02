import { test, expect } from '../fixtures/test';

test.describe('Inventory', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginAsStandardUser }) => {
    await loginAsStandardUser;
  });

  test('listado de productos', async ({ inventoryPage }) => {
    await inventoryPage.expectLoaded();
  });

  test('validación de nombres', async ({ inventoryPage }) => {
    const names = await inventoryPage.getProductNames();
    expect(names).toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');
    expect(names).toContain('Sauce Labs Onesie');
  });

  test('validación de precios', async ({ inventoryPage }) => {
    const prices = await inventoryPage.getProductPrices();
    expect(prices.length).toBe(6);
    for (const price of prices) {
      expect(price).toBeGreaterThan(0);
    }
  });

  test('sorting por precio de menor a mayor', async ({ inventoryPage }) => {
    await inventoryPage.sortSelect.selectOption('lohi');
    const prices = await inventoryPage.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});
