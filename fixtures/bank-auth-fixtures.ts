import { test as base, Page, BrowserContext } from '@playwright/test';
import { BankLoginPage } from 'src/pages/bank-auth/BankLoginPage';
import { BankDashboardPage } from 'src/pages/bank-auth/BankDashboardPage';

interface bankAuthFixtures {
    /** A BankLoginPage instance with NO auth (clean state) */
    bankLoginPage: BankLoginPage;
    bankContext: BrowserContext;
    bankDashboardPage: BankDashboardPage;
}

export const test = base.extend<bankAuthFixtures>({
 bankContext: async ({ browser }, use) => {
    const context = await browser.newContext();
    //const page = await context.newPage();
    await use(context);
    await context.close();
 },
 
bankLoginPage : async ({ bankContext }, use) => {
    const page = await bankContext.newPage();
    const bankLoginPage = new BankLoginPage(page);
    await use(bankLoginPage);
 },

 bankDashboardPage: async ({ bankContext }, use) => {
    const page = await bankContext.newPage();
    const bankDashboardPage = new BankDashboardPage(page);
    await use(bankDashboardPage);
    await page.close();
}
})
