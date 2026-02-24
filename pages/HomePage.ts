import { expect, Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async expectVisible(): Promise<void> {
    await expect(this.page.getByRole('link', { name: 'Home' })).toBeVisible();
  }

  async goToLogin(): Promise<void> {
    await this.page.getByRole('link', { name: 'Signup / Login' }).click();
  }

  async goToProducts(): Promise<void> {
    await this.page.getByRole('link', { name: 'Products' }).click();
  }
}
