import type { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  get firstName() {
    return this.page.getByRole('textbox', { name: 'First Name' });
  }

  get lastName() {
    return this.page.getByRole('textbox', { name: 'Last Name' });
  }

  get postalCode() {
    return this.page.getByRole('textbox', { name: 'Zip/Postal Code' });
  }

  get confirmationMessage() {
    return this.page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  async fillCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string,
  ): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async finishOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }
}
