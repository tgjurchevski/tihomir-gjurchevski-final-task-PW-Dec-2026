import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class ProductsPage extends BaseShopPage {
    readonly searchedProductsHeading: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly productCards: Locator;
    readonly productNames: Locator;
    readonly addedModal: Locator;
    readonly continueShoppingButton: Locator;
    readonly viewCartLink: Locator;


    constructor(page: Page) {
        super(page);
        this.searchedProductsHeading = page.getByRole('heading', { name: 'Searched Products' });
        this.searchInput = page.getByPlaceholder('Search Product');
        this.searchButton = page.locator('#submit_search');
        this.productCards = page.locator('.features_items .product-image-wrapper');
        this.productNames = page.locator('.features_items .product-image-wrapper .productinfo p');
        this.addedModal = page.locator('#cartModal');
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
        this.viewCartLink = this.addedModal.getByRole('link', { name: 'View Cart' });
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

    async search(keyword: string): Promise<void> {
        await this.searchInput.fill(keyword);
        await this.searchButton.click();
    }

    async searchResultsShown(): Promise<void> {
        await expect(this.searchedProductsHeading).toBeVisible();
        await expect(this.productCards).not.toHaveCount(0);
    }

    async getProductNames(): Promise<string[]> {
        const names = await this.productNames.allTextContents();
        return names;
    }

    async openProductDetails(index: number): Promise<void> {
        await this.productCards.nth(index).getByRole('link', { name: 'View Product' }).click();
    }

    async addProductToCart(index: number): Promise<void> {
        const card = this.productCards.nth(index);
        await card.hover();
        await card.locator('.product-overlay').getByText('Add to cart').click();
        await expect(this.addedModal).toBeVisible();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
        await expect(this.addedModal).not.toBeVisible();
    }

    async viewCart(): Promise<void> {
        await this.viewCartLink.click();
    }
}