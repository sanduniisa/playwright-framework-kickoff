import { test } from "../../../fixtures/bank-auth-fixtures";
import { BankDashboardPage } from "src/pages/bank-auth/BankDashboardPage";

test("Verify account overview section is visible", async ({ page }) => {
    const bankDashboardPage = new BankDashboardPage(page);
    await bankDashboardPage.navigate();
    await bankDashboardPage.verifyDashboardLoaded();
});
