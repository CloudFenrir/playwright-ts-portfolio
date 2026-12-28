import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  
    readonly inventoryItems: Locator;
    readonly cartBadge: Locator;
    readonly sortDropdown: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;

    constructor(private readonly page: Page){
        this.inventoryItems = page.getByTestId('inventory-item');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.productNames = page.getByTestId('inventory-item-name');
        this.productPrices = page.getByTestId('inventory-item-price');
    }

    private productCard(productName: string): Locator {
        return this.inventoryItems.filter({ hasText: productName });
    }

    async addToCart(productName: string): Promise<void> {
        await this.productCard(productName)
        .getByRole('button', { name: 'Add to cart' })
        .click();
    }

    async removeFromCart(productName: string): Promise<void> {
        await this.productCard(productName)
        .getByRole('button', { name: 'Remove' })
        .click();
    }

    async getProductNames(): Promise<string[]> {
        return this.productNames.allTextContents();
    }

    async sortBy(option: string): Promise<void> {
        await this.sortDropdown.selectOption(option);
    }

    productButton(productName: string): Locator {
        return this.productCard(productName).getByRole('button', { name: /^(Add to cart|Remove)$/ });
    }

    async getProductPrices(): Promise<number[]> {
        const prices = await this.productPrices.allTextContents();
        return prices.map(p => parseFloat(p.replace('$', '')));
    }

    comparePriceOrder(originalOrder: number[], expectedOrder: number[]): boolean {
        for (let index = 1; index < expectedOrder.length; index++) {
            if(expectedOrder[index - 1] > expectedOrder[index]){
                return false;
            }
        }
        return true;
    }
    
}