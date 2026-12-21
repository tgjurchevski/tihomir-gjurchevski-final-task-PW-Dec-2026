import { test, expect } from '@playwright/test';
import { epic, feature, story, severity, Severity } from 'allure-js-commons';
import { generateUser } from '../utils/generateUser';
import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
import { ProductsPage } from '../pages/automationExercise/ProductsPage';
import { ProductDetailPage } from '../pages/automationExercise/ProductDetailPage';

test.describe('Final task: e-commerce shopping flow', () => {
    // test describe groups all of the tests of the e-commerce shopping flow for the final task

    test.only('TC-SHOP-005 Product detail: product information page shows correct data', async ({ page }) => {
        await epic('Shopping');
        await feature('Product detail');
        await story('Product information page');
        await severity(Severity.CRITICAL);

        const homePage = new ShopHomePage(page);
        await homePage.open();
        await homePage.assertOnPage();

        const productsPage = new ProductsPage(page);
        await productsPage.open();
        await productsPage.assertOnPage();

        await productsPage.openProductDetails(0);
        const productDetailPage = new ProductDetailPage(page);
        await productDetailPage.assertOnPage();
        await productDetailPage.assertProductDetailsVisible();
    });

    test('TC-SHOP-009 Subscription: subscribing from the footer shows a success message', async ({ page }) => {

        await epic('Marketing');
        await feature('Newsletter');
        await story('Footer subscription');
        await severity(Severity.MINOR);


        const homePage = new ShopHomePage(page);
        await homePage.open();
        await homePage.assertOnPage();
        await homePage.subscribe(generateUser().email);
        await homePage.assertSubscriptionSuccess();
    });
});
