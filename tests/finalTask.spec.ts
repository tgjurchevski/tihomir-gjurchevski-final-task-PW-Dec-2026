import { test, expect } from '../fixtures/pages.fixtures';
import { epic, feature, story, severity, Severity } from 'allure-js-commons';
import { generateUser } from '../utils/generateUser';

test.describe('Final task: e-commerce shopping flow', () => {
    // test describe groups all of the tests of the e-commerce shopping flow for the final task

    test('TC-SHOP-005 Product detail: product information page shows correct data', async ({ productsPage, productDetailPage }) => {
        await epic('Shopping');
        await feature('Product detail');
        await story('View product info');
        await severity(Severity.MINOR);

        await productsPage.open();
        await productsPage.assertOnPage();

        await productsPage.openProductDetails(0);
        await productDetailPage.assertOnPage();
        await productDetailPage.assertProductDetailsVisible();
    });

    test('TC-SHOP-009 Subscription: subscribing from the footer shows a success message', async ({ homePage }) => {
        await epic('Marketing');
        await feature('Newsletter');
        await story('Footer subscription');
        await severity(Severity.MINOR);

        await homePage.open();
        await homePage.assertOnPage();
        await homePage.subscribe(generateUser().email);
        await homePage.assertSubscriptionSuccess();
    });
});
