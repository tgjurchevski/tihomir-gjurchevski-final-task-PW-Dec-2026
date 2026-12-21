import { test, expect } from '../fixtures/pages.fixtures';
import { epic, feature, story, severity, Severity } from 'allure-js-commons';
import { generateUser } from '../utils/generateUser';

test.describe('Final task: e-commerce shopping flow', () => {
    // test describe groups all of the tests of the e-commerce shopping flow for the final task

    test.only('TC-SHOP-002 Search: keyword search returns only matching products', async ({ page, productsPage, productDetailPage }) => {
        await epic('Shopping');
        await feature('Product Search');
        await story('Keyword search');
        await severity(Severity.NORMAL);
        await productsPage.open();
        await productsPage.assertOnPage();

        await productsPage.search('Dress');
        await productsPage.searchResultsShown();

        const otherProducts = productsPage.productCards.filter({ hasNotText: 'Dress' });
        const count = await otherProducts.count();

        for (let i = 0; i < count; i++) {
            await otherProducts.nth(i).getByRole('link', { name: 'View Product' }).click();
            await expect(productDetailPage.category).toContainText('Dress');
            await page.goBack();
        }
    });

    test('TC-SHOP-005 Product detail: product information page shows correct data', async ({ productsPage, productDetailPage }) => {
        await epic('Shopping');
        await feature('Product Detail');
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
