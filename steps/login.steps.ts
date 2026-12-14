import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

const { Given, When, Then } = createBdd();

Given('que el usuario navega a la página de inicio de sesión', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('inicia sesión con el perfil {string}', async ({ page }, profileNumber: string) => {
  const loginPage = new LoginPage(page);
  await loginPage.loginWithProfile(profileNumber);
});

Then('debería acceder al panel principal', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(loginPage.productsHeading).toBeVisible();
});
