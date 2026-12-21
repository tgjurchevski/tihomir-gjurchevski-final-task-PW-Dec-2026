import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class ProductsPage extends BaseShopPage {
    readonly productCards: Locator;

    constructor(page: Page) {
        super(page);
        this.productCards = page.locator('.features_items .product-image-wrapper');
    }

    async open(): Promise<void> {
        const responsePromise = this.page.waitForResponse('**/products');
        await this.goto('/products');
        await responsePromise;
    }


    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL(/products/);
        await expect(this.page).toHaveTitle('Automation Exercise - All Products');
        await expect(this.productCards.first()).toBeVisible();
    }

    async openProductDetails(index: number): Promise<void> {
        await this.productCards.nth(index).getByRole('link', { name: 'View Product' }).click();
    }
}