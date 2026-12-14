import type { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  private get inventoryItems() {
    return this.page.locator('[data-test="inventory-item"]');
  }

  private get sortProducts() {
    return this.page.getByRole('combobox', { name: 'Sort products' });
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.inventoryItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart(): Promise<void> {
    await this.page.getByRole('button', { name: /^Cart/ }).click();
  }

  async beginCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  async selectSortOrder(order: string): Promise<void> {
    await this.sortProducts.selectOption({ label: order });
  }

  async getDisplayedPrices(): Promise<number[]> {
    const prices = await this.page
      .locator('[data-test="inventory-item-price"]')
      .allTextContents();

    return prices.map((price) => {
      const amount = Number(price.replace('$', '').trim());
      if (!Number.isFinite(amount)) {
        throw new Error(`No se pudo interpretar el precio del producto: ${price}`);
      }
      return amount;
    });
  }
}
