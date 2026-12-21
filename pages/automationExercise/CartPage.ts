import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class CartPage extends BaseShopPage {
    readonly cartItems: Locator;

    constructor(page: Page) {
        super(page);
        this.cartItems = page.locator('#cart_info_table tbody tr');
    }

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL(/view_cart/);
    }

    async assertCartItemsCount(count: number): Promise<void> {
        await expect(this.cartItems).toHaveCount(count);
    }

    async assertProductRow(name: string, price: string): Promise<void> {
        const row = this.cartItems.filter({ hasText: name });
        await expect(row.locator('.cart_price')).toHaveText(price)
        await expect(row.locator('.cart_quantity')).toHaveText('1');
        await expect(row.locator('.cart_total')).toHaveText(price);
    }
}