import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartButton: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly resetLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartButton = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetLink = page.locator('#reset_sidebar_link');
  }

  async verifyPageTitle(expectedTitle: string): Promise<void> {
    await this.pageTitle.waitFor({ state: 'visible' });
    await expect(this.pageTitle).toHaveText(expectedTitle);
  }

  // POM-friendly aliases expected by tests
  async goto(path: string = '/inventory.html'): Promise<void> {
    await super.navigate(path);
  }

  async expectLoaded(): Promise<void> {
    await this.verifyPageTitle('Products');
  }

  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  async getProductDetails(productName: string): Promise<{ name: string; description: string; price: number }> {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName }).first();
    await item.waitFor({ state: 'visible' });

    const name = (await item.locator('.inventory_item_name').textContent())?.trim() ?? '';
    const description = (await item.locator('.inventory_item_desc').textContent())?.trim() ?? '';
    const priceText = (await item.locator('.inventory_item_price').textContent())?.trim() ?? '0';
    const price = Number(priceText.replace('$', ''));

    return { name, description, price };
  }

  async addProductToCart(productName: string): Promise<void> {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName }).first();
    const button = item.locator('button');
    await button.waitFor({ state: 'visible' });
    await button.click();
  }

  // Accepts product id slug like 'sauce-labs-backpack' and clicks the corresponding add button
  async addToCart(productId: string): Promise<void> {
    const selector = `[data-test="add-to-cart-${productId}"]`;
    await this.page.locator(selector).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName }).first();
    const button = item.locator('button');
    await button.waitFor({ state: 'visible' });
    await button.click();
  }

  async getCartCount(): Promise<number> {
    // cartBadge may not exist when empty — return numeric badge value or 0
    const visible = await this.cartBadge.isVisible().catch(() => false);
    if (!visible) return 0;
    const text = await this.cartBadge.textContent();
    return Number(text ?? '0');
  }

  async canAddProductToCart(productName: string): Promise<boolean> {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName }).first();
    const button = item.locator('button');
    await button.waitFor({ state: 'visible' });
    return (await button.textContent())?.includes('Add to cart') ?? true;
  }

  async sortProducts(sortType: string): Promise<void> {
    await this.page.selectOption('.product_sort_container', sortType);
  }

  async getProductNames(): Promise<string[]> {
    return (await this.page.locator('.inventory_item_name').allTextContents()).map(name => name.trim());
  }

  async getProductPrices(): Promise<number[]> {
    return (await this.page.locator('.inventory_item_price').allTextContents()).map(price => Number(price.replace('$', '').trim()));
  }

  // POM-friendly aliases
  async sortBy(sortType: string): Promise<void> {
    await this.sortProducts(sortType);
  }

  async getItemPrices(): Promise<number[]> {
    return await this.getProductPrices();
  }

  async getItemNames(): Promise<string[]> {
    return await this.getProductNames();
  }

  async verifyProductsSortedPriceLowHigh(): Promise<void> {
    const prices = await this.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  }

  async clickProduct(productName: string): Promise<void> {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName }).first();
    await item.locator('.inventory_item_name').click();
  }

  async goToCart(): Promise<void> {
    await this.cartButton.waitFor({ state: 'visible' });
    await this.cartButton.click();
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async closeMenu(): Promise<void> {
    await this.page.locator('.bm-cross-button').click().catch(() => {});
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutLink.waitFor({ state: 'visible' });
    await this.logoutLink.click();
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.resetLink.waitFor({ state: 'visible' });
    await this.resetLink.click();
  }
}
