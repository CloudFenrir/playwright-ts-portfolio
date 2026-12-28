import { test, expect } from '../fixtures/fixtures';

test.describe('Inventory tests', () => {

    test('shows 6 products', async ({ inventoryPage }) => {
        await expect(inventoryPage.inventoryItems).toHaveCount(6);
    });

    test('adds and removes the backpack from the cart', async ({ inventoryPage }) => {
        const product = 'Sauce Labs Backpack';

        await inventoryPage.addToCart(product);
        await expect(inventoryPage.cartBadge).toHaveText('1');  
        await expect(inventoryPage.productButton(product)).toHaveText('Remove');

        await inventoryPage.removeFromCart(product);
        await expect(inventoryPage.cartBadge).toBeHidden();
        await expect(inventoryPage.productButton(product)).toHaveText('Wrong text');
    })

    test('Validate sort is working correctly', async ({ inventoryPage }) => {
        const names = await inventoryPage.getProductNames();
        const expected = [...names].sort((a, b) => b.localeCompare(a));

        await inventoryPage.sortBy('Name (Z to A)');

        await expect(inventoryPage.productNames).toHaveText(expected);

    })

    test('Sorting prices from lower to higher', async ({ inventoryPage }) => {
        await inventoryPage.sortBy('Price (low to high)');

        await expect.poll(async () => {
        const prices = await inventoryPage.getProductPrices();
        return [...prices].sort((a, b) => a - b).join() === prices.join();
    }, { message: 'Prices should be sorted from low to high' }).toBe(true);


        const prices = await inventoryPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    })

});