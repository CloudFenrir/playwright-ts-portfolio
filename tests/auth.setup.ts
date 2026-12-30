import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
  const inventoryPage = new InventoryPage(page);
  await expect(inventoryPage.inventoryItems.first()).toBeVisible();
  await page.context().storageState({ path: authFile });
});
