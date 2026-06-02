import { env } from '../config/env';
import { test, expect } from '../fixtures/test';

test.describe('Login', () => {
  test('login válido', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(env.standardUser);
    await inventoryPage.expectLoaded();
  });

  test('login inválido', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login({ username: 'invalid_user', password: 'invalid_password' });
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('validación de campos obligatorios', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.submitEmpty();
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });
});
