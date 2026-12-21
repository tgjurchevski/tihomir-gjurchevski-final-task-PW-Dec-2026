import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class CartPage extends BaseShopPage {
    readonly cartItems: Locator;
    readonly emptyCartMessage: Locator;
    readonly proceedToCheckoutButton: Locator;



    constructor(page: Page) {
        super(page);
        this.cartItems = page.locator('#cart_info_table tbody tr');
        this.emptyCartMessage = page.getByText('Cart is empty!');
        this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');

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

    async removeProductFromCart(name: string): Promise<void> {
        const row = this.cartItems.filter({ hasText: name });
        await row.locator('.cart_quantity_delete').click();
        // the site is slower on CI when deleting from the cart, so wait up to 10s instead of the default 5s
        await expect.poll(() => row.count(), { timeout: 10000 }).toBe(0);
    }

    async assertCartIsEmpty(): Promise<void> {
        await expect(this.emptyCartMessage).toBeVisible();
    }

    async proceedToCheckout(): Promise<void> {
        await this.proceedToCheckoutButton.click();
    }
}