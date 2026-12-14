import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';

const { When, Then } = createBdd();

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
