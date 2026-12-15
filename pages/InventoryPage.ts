import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  private get inventoryItems() {
    return this.page.locator('[data-test="inventory-item"]');
  }

  private get sortProducts() {
    return this.page.getByRole('combobox', { name: 'Sort products' });
  }

  get detailPrice(): Locator {
    return this.page.locator('[data-test="inventory-item-price"]');
  }

  get emptyCartButton(): Locator {
    return this.page.getByRole('button', { name: 'Cart, empty' });
  }

  get cartBadge(): Locator {
    return this.page.locator('[data-test="shopping-cart-badge"]');
  }

  productAddToCartButton(productName: string): Locator {
    return this.inventoryItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' });
  }

  async getProductListPrice(productName: string): Promise<string> {
    const price = await this.inventoryItems
      .filter({ hasText: productName })
      .locator('[data-test="inventory-item-price"]')
      .textContent();

    if (!price?.trim()) {
      throw new Error(`No se encontró el precio en la lista para el producto: ${productName}`);
    }

    return price.trim();
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.inventoryItems
      .filter({ hasText: productName })
      .getByRole('button', { name: `View details for ${productName}` })
      .first()
      .click();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productAddToCartButton(productName).click();
  }

  async addCurrentProductToCart(): Promise<void> {
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }

  async backToProducts(): Promise<void> {
    await this.page.getByRole('button', { name: 'Back to products' }).click();
  }

  async openCart(): Promise<void> {
    await this.page.getByRole('button', { name: /^Cart/ }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.inventoryItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async continueShopping(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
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
