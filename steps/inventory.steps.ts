import { expect, type Page } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';

const { When, Then } = createBdd();
const expectedProductPrices = new WeakMap<Page, string>();

When('agrega el producto {string} al carrito', async ({ page }, productName: string) => {
  await new InventoryPage(page).addProductToCart(productName);
});

When(
  'agrega todos los productos del archivo {string} al carrito',
  async ({ page }, filePath: string) => {
    const content = await readFile(path.resolve(process.cwd(), filePath), 'utf8');
    const products: unknown = JSON.parse(content);

    if (
      !Array.isArray(products) ||
      products.length === 0 ||
      !products.every((product): product is string => typeof product === 'string')
    ) {
      throw new Error(`El archivo ${filePath} debe contener una lista JSON no vacía de productos.`);
    }

    const inventoryPage = new InventoryPage(page);
    for (const product of products) {
      await inventoryPage.addProductToCart(product);
    }
  },
);

When('navega al carrito de compras', async ({ page }) => {
  await new InventoryPage(page).openCart();
});

When(
  'procede al pago completando sus datos {string}, {string} y {string}',
  async ({ page }, firstName: string, lastName: string, postalCode: string) => {
    await new InventoryPage(page).beginCheckout();
    await new CheckoutPage(page).fillCustomerInformation(firstName, lastName, postalCode);
  },
);

When('finaliza la orden de compra', async ({ page }) => {
  await new CheckoutPage(page).finishOrder();
});

Then(
  'debería ver el mensaje de confirmación {string}',
  async ({ page }, message: string) => {
    await expect(new CheckoutPage(page).confirmationMessage).toHaveText(message);
  },
);

When('selecciona el ordenamiento {string}', async ({ page }, order: string) => {
  await new InventoryPage(page).selectSortOrder(order);
});

Then('los productos deberían mostrarse ordenados por precio ascendente', async ({ page }) => {
  const prices = await new InventoryPage(page).getDisplayedPrices();

  expect(prices.length).toBeGreaterThan(0);
  expect(prices).toEqual([...prices].sort((left, right) => left - right));
});

When('ingresa al producto {string}', async ({ page }, productName: string) => {
  const inventoryPage = new InventoryPage(page);
  const listPrice = await inventoryPage.getProductListPrice(productName);

  expectedProductPrices.set(page, listPrice);
  await inventoryPage.openProductDetails(productName);
});

Then(
  'el precio del producto en el detalle debería coincidir con el precio de la lista',
  async ({ page }) => {
    const expectedPrice = expectedProductPrices.get(page);

    expect(expectedPrice).toBeTruthy();
    await expect(new InventoryPage(page).detailPrice).toHaveText(expectedPrice!);
  },
);

When('lo agrega al carrito', async ({ page }) => {
  await new InventoryPage(page).addCurrentProductToCart();
});

When('vuelve a los productos', async ({ page }) => {
  await new InventoryPage(page).backToProducts();
});

When('elimina el producto {string} del carrito', async ({ page }, productName: string) => {
  await new InventoryPage(page).removeProductFromCart(productName);
});

When('hace clic en continuar comprando', async ({ page }) => {
  await new InventoryPage(page).continueShopping();
});

Then('el carrito debería estar vacío', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);

  await expect(inventoryPage.emptyCartButton).toBeVisible();
  await expect(inventoryPage.cartBadge).toBeHidden();
});

Then(
  'en el producto {string} debería mostrarse disponible para agregar al carrito',
  async ({ page }, productName: string) => {
    await expect(new InventoryPage(page).productAddToCartButton(productName)).toBeVisible();
  },
);
