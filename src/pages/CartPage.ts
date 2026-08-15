import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly cartItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.cartItems = page.locator('.cart_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getCartItemNames(): Promise<string[]> {
    return (await this.itemNames.allTextContents()).map(name => name.trim());
  }

  async proceedToCheckout(): Promise<void> {
    await this.waitAndClick(this.checkoutButton);
  }

  async removeItem(itemName: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: itemName }).first();
    const removeButton = item.locator('button');
    await removeButton.waitFor({ state: 'visible' });
    await removeButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.waitAndClick(this.continueShoppingButton);
  }

  async getCartTotal(): Promise<number> {
    const prices = (await this.itemPrices.allTextContents()).map(price => Number(price.replace('$', '').trim()));
    return prices.reduce((sum, price) => sum + price, 0);
  }

  async goToCheckout(): Promise<void> {
    await this.proceedToCheckout();
  }
}
