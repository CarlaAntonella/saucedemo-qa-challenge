import { expect, Page } from '@playwright/test';

export class ProductDetailPage {
  constructor(private readonly page: Page) {}

  readonly name = this.page.locator('[data-test="inventory-item-name"]');
  readonly description = this.page.locator('[data-test="inventory-item-desc"]');
  readonly cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');

  async expectProduct(name: string) {
    await expect(this.name).toHaveText(name);
  }

  async remove() {
    await this.page.getByRole('button', { name: 'Remove' }).click();
  }

  async addToCart() {
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }
}
