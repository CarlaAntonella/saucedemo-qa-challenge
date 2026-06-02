import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  readonly items = this.page.locator('[data-test="inventory-item"]');
  readonly checkoutButton = this.page.locator('[data-test="checkout"]');
  readonly cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');

  async expectProduct(name: string) {
    await expect(this.page.getByText(name, { exact: true })).toBeVisible();
  }

  async removeProduct(name: string) {
    await this.items.filter({ hasText: name }).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
