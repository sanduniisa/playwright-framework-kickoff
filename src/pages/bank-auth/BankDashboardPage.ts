import { expect, type Locator,  type Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class BankDashboardPage extends BasePage {
    readonly accountOverviewLink: Locator;

  constructor(page: Page) {
    super(page);
    this.accountOverviewLink = page.locator('#account_overview');
  }
  //NAVIGATION
  async navigate(path: string = 'https://parabank.parasoft.com/parabank/overview.htm'): Promise<void> {
    await super.navigate(path);
  }
  async verifyDashboardLoaded(): Promise<void> {
    await expect(this.accountOverviewLink).toBeVisible({ timeout: 5000 });
  }
}