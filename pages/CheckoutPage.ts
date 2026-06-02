import { expect, Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  readonly firstName = this.page.locator('[data-test="firstName"]');
  readonly lastName = this.page.locator('[data-test="lastName"]');
  readonly postalCode = this.page.locator('[data-test="postalCode"]');
  readonly continueButton = this.page.locator('[data-test="continue"]');
  readonly cancelButton = this.page.locator('[data-test="cancel"]');
  readonly finishButton = this.page.locator('[data-test="finish"]');
  readonly errorMessage = this.page.locator('[data-test="error"]');
  readonly completeHeader = this.page.locator('[data-test="complete-header"]');
  readonly total = this.page.locator('[data-test="total-label"]');

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async expectCompleted() {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
