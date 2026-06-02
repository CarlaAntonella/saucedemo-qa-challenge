import { expect, Page } from '@playwright/test';
import { AppUser } from '../config/env';

export class LoginPage {
  constructor(private readonly page: Page) {}

  readonly username = this.page.locator('[data-test="username"]');
  readonly password = this.page.locator('[data-test="password"]');
  readonly loginButton = this.page.locator('[data-test="login-button"]');
  readonly errorMessage = this.page.locator('[data-test="error"]');

  async goto() {
    await this.page.goto('/');
    await expect(this.loginButton).toBeVisible();
  }

  async login(user: AppUser) {
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.loginButton.click();
  }

  async submitEmpty() {
    await this.loginButton.click();
  }
}
