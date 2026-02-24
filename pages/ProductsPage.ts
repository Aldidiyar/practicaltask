import { expect, Locator, Page } from '@playwright/test';
import { ProductSnapshot } from '../models/types';
import { parsePrice } from '../utils/price';

export class ProductsPage {
  constructor(private readonly page: Page) {}

  private productsGrid(): Locator {
    return this.page.locator('.features_items .product-image-wrapper');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/products/);
    await expect(this.productsGrid().first()).toBeVisible();
  }

  async readProduct(index: number): Promise<ProductSnapshot> {
    const product = this.productsGrid().nth(index);
    const name = (await product.locator('.productinfo p').innerText()).trim();
    const priceText = (await product.locator('.productinfo h2').innerText()).trim();

    return {
      name,
      priceText,
      priceValue: parsePrice(priceText),
    };
  }

  async addProduct(index: number, continueShopping: boolean): Promise<void> {
    const product = this.productsGrid().nth(index);
    await product.hover();
    await product.locator('.overlay-content a.add-to-cart').click();

    if (continueShopping) {
      await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
    } else {
      await this.page.getByRole('link', { name: 'View Cart' }).click();
    }
  }
}
