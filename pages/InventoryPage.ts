import { expect, Locator, Page } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  readonly title = this.page.locator('[data-test="title"]');
  readonly items = this.page.locator('[data-test="inventory-item"]');
  readonly cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
  readonly cartLink = this.page.locator('[data-test="shopping-cart-link"]');
  readonly sortSelect = this.page.locator('[data-test="product-sort-container"]');

  async expectLoaded() {
    await expect(this.title).toHaveText('Products');
    await expect(this.items).toHaveCount(6);
  }

  itemByName(name: string): Locator {
    return this.items.filter({ hasText: name });
  }

  async addProduct(name: string) {
    await this.itemByName(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProduct(name: string) {
    await this.itemByName(name).getByRole('button', { name: 'Remove' }).click();
  }

  async openProduct(name: string) {
    await this.page.getByText(name, { exact: true }).click();
  }

  async getProductNames(): Promise<string[]> {
    return this.page.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const prices = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
    return prices.map(price => Number(price.replace('$', '')));
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
