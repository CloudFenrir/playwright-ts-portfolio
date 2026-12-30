import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

type MyFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/inventory/);
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
    await use(inventoryPage);
  },
});

export { expect } from '@playwright/test';
