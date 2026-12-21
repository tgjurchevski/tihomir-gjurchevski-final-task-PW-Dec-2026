import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class ProductDetailPage extends BaseShopPage {

    readonly productName: Locator;
    readonly category: Locator;
    readonly price: Locator;
    readonly availability: Locator;
    readonly condition: Locator;
    readonly brand: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        super(page);
        this.productName = page.locator('.product-information').getByRole('heading', { level: 2 });
        this.category = page.locator('.product-information').getByText('Category');
        this.price = page.locator('.product-information').getByText('Rs.');
        this.availability = page.locator('.product-information').locator('p', { hasText: 'Availability' });
        this.condition = page.locator('.product-information').locator('p', { hasText: 'Condition' });
        this.brand = page.locator('.product-information').locator('p', { hasText: 'Brand' });
        this.addToCartButton = page.locator('.product-information').locator('button', { hasText: 'Add to cart' });

        // Alternative: search on the whole page (only productName needs .product-information, the page has 7 headings)
        //this.productName = page.locator('.product-information').getByRole('heading');
        // this.category = page.getByText('Category:');
        // this.price = page.getByText('Rs.');
        // this.availability = page.locator('p', { hasText: 'Availability:' });
        // this.condition = page.locator('p', { hasText: 'Condition:' });
        // this.brand = page.locator('p', { hasText: 'Brand:' });
        // this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    }

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL(/product_details/);
        await expect(this.productName).toBeVisible();
    }

    async assertProductDetailsVisible(): Promise<void> {
        await expect(this.productName).not.toBeEmpty();
        await expect(this.category).not.toHaveText('Category:');
        await expect(this.price).not.toHaveText('Rs.');
        await expect(this.availability).not.toHaveText('Availability:');
        await expect(this.condition).not.toHaveText('Condition:');
        await expect(this.brand).not.toHaveText('Brand:');
        await expect(this.addToCartButton).toBeVisible();
    }
}