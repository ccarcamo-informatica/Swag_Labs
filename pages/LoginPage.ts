import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get username() {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  get password() {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  get productsHeading() {
    return this.page.getByText('Products', { exact: true });
  }

  async navigate(): Promise<void> {
    const appUrl = process.env.APP_URL;
    if (!appUrl) {
      throw new Error('APP_URL no está definido en .env');
    }

    await this.page.goto(appUrl);
  }

  async loginWithProfile(profileNumber: string): Promise<void> {
    const username = process.env[`APP_USER_${profileNumber}`];
    const password = process.env[`APP_PASSWORD_${profileNumber}`];

    if (!username || !password) {
      throw new Error(`Credenciales no configuradas para el perfil ${profileNumber}`);
    }

    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
