import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly pageTitle: Locator;
  readonly errorMessage: Locator;
  readonly completionHeader: Locator;
  readonly backToProductsButton: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.pageTitle = page.locator('.title');
    this.errorMessage = page.locator('[data-test="error"]');
    this.completionHeader = page.locator('.complete-header');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
  }

  async fillShippingInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.waitAndFill(this.firstNameInput, firstName);
    await this.waitAndFill(this.lastNameInput, lastName);
    await this.waitAndFill(this.postalCodeInput, postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.waitAndClick(this.continueButton);
  }

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillShippingInfo(firstName, lastName, postalCode);
    await this.continueToOverview();
  }

  async verifyOnStepTwo(): Promise<void> {
    await this.pageTitle.waitFor({ state: 'visible' });
    await expect(this.pageTitle).toHaveText(/Checkout: Overview/i);
  }

  async getTotalPrice(): Promise<string> {
    return (await this.totalLabel.textContent())?.trim() ?? '';
  }

  async finishCheckout(): Promise<void> {
    await this.waitAndClick(this.finishButton);
  }

  async isOrderComplete(): Promise<boolean> {
    return await this.completionHeader.isVisible();
  }

  async getCompletionMessage(): Promise<string> {
    return (await this.completionHeader.textContent())?.trim() ?? '';
  }

  async completeCheckout(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillShippingInfo(firstName, lastName, postalCode);
    await this.continueToOverview();
    await this.finishCheckout();
  }

  async verifyOrderSuccess(): Promise<void> {
    await this.completionHeader.waitFor({ state: 'visible' });
    await expect(this.completionHeader).toContainText('THANK YOU FOR YOUR ORDER');
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent())?.trim() ?? '';
  }

  async cancelCheckout(): Promise<void> {
    await this.waitAndClick(this.cancelButton);
  }

  async getItemTotal(): Promise<number> {
    return await this.parseMoney(this.subtotalLabel);
  }

  async getTax(): Promise<number> {
    return await this.parseMoney(this.taxLabel);
  }

  async getTotalAsNumber(): Promise<number> {
    return await this.parseMoney(this.totalLabel);
  }

  async backToProducts(): Promise<void> {
    await this.waitAndClick(this.backToProductsButton);
  }

  private async parseMoney(locator: Locator): Promise<number> {
    const text = (await locator.textContent())?.trim() ?? '0';
    return Number(text.replace(/[^0-9.]/g, ''));
  }
}
