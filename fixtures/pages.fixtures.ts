import { test as base } from '@playwright/test';
import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
import { ProductsPage } from '../pages/automationExercise/ProductsPage';
import { ProductDetailPage } from '../pages/automationExercise/ProductDetailPage';
export { expect } from '@playwright/test';

type PageObjects = {
    homePage: ShopHomePage;
    productsPage: ProductsPage;
    productDetailPage: ProductDetailPage;
};

export const test = base.extend<PageObjects>({
    homePage: async ({ page }, use) => {
        await use(new ShopHomePage(page));
    },
    productsPage: async ({ page }, use) => {
        await use(new ProductsPage(page));
    },
    productDetailPage: async ({ page }, use) => {
        await use(new ProductDetailPage(page));
    },
});


