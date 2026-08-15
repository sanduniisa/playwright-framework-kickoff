import { test as setup, expect } from '@playwright/test';
import { BankLoginPage } from 'src/pages/bank-auth/BankLoginPage';

setup('authenticate as bank admin user', async ({ page }) => {
        const bankAuthFile = 'playwright/.auth/bank-admin.json';
        const bankLoginPage = new BankLoginPage(page);
        //step 1 navigate to bank login page
        await bankLoginPage.navigate();
        await bankLoginPage.waitForPageLoad();
        // step 2 login as an admin
        await bankLoginPage.login('sanduni-test', 'test@123');
        //step 3 wait for dashboard load
        await bankLoginPage.waitForUrl('**/dashboard');
        // step 3 verify login successfull by checking page title
        await bankLoginPage.verifyTitle(/Bank Dashboard /);
        // step 4 save the authentication state (cookies + localStorage)
        await page.context().storageState({ path: bankAuthFile });
        console.log('✅ Bank admin authentication state saved to:', bankAuthFile);
})