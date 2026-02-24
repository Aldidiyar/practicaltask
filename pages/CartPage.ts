import { expect, Locator, Page } from '@playwright/test';
import { ProductSnapshot } from '../models/types';
import { parsePrice } from '../utils/price';

export class CartPage {
  constructor(private readonly page: Page) {}

  private rows(): Locator {
    return this.page.locator('#cart_info_table tbody tr[id^="product-"]');
  }

  async expectProductsCount(expectedCount: number): Promise<void> {
    await expect(this.rows()).toHaveCount(expectedCount);
  }

  async expectProduct(snapshot: ProductSnapshot, expectedQty: number): Promise<void> {
    const row = this.page.locator('#cart_info_table tbody tr', {
      has: this.page.locator('.cart_description a', { hasText: snapshot.name }),
    });

    await expect(row).toBeVisible();

    const priceText = (await row.locator('.cart_price p').innerText()).trim();
    const qtyText = (await row.locator('.cart_quantity button').innerText()).trim();
    const totalText = (await row.locator('.cart_total p').innerText()).trim();

    expect(parsePrice(priceText)).toBe(snapshot.priceValue);
    expect(Number(qtyText)).toBe(expectedQty);
    expect(parsePrice(totalText)).toBe(snapshot.priceValue * expectedQty);
  }
}
