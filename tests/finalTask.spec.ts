import { test, expect } from '../fixtures/authenticatedShopPage';
import { epic, feature, story, severity, Severity } from 'allure-js-commons';
import { generateUser, generateCard } from '../utils/generateUser';

test.describe('Final task: e-commerce shopping flow', () => {
    test.beforeEach(async ({ page }) => {
        // block Google ads, they cover buttons and make tests fail
        await page.route('**/*googlesyndication.com/**', (route) => route.abort());
    });
    // test describe groups all of the tests of the e-commerce shopping flow for the final task

    test('TC-SHOP-001 Happy path: full shopping flow (register -> browse -> checkout)', async ({ homePage, signupLoginPage, accountCreationPage, productsPage, cartPage, checkoutPage, paymentPage, paymentConfirmationPage, shopApi, shopUser }) => {
        await epic('Shopping');
        await feature('Checkout');
        await story('Full E2E flow');
        await severity(Severity.CRITICAL);

        await homePage.open();
        await homePage.assertOnPage();
        await homePage.goToSignupLogin();

        await signupLoginPage.assertOnPage();
        await signupLoginPage.startSignup(shopUser.name, shopUser.email);

        await accountCreationPage.assertOnPage();
        await accountCreationPage.fillAccountForm(shopUser);
        await accountCreationPage.createAccount();
        await accountCreationPage.assertAccountCreated();
        await accountCreationPage.continue();

        await homePage.assertLoggedInAs(shopUser.name);

        await productsPage.open();
        await productsPage.assertOnPage();
        await productsPage.addProductToCart(0);
        await productsPage.viewCart();

        await cartPage.assertOnPage();
        await cartPage.proceedToCheckout();

        await checkoutPage.assertOnPage();
        await checkoutPage.assertDeliveryAddress(shopUser);
        await checkoutPage.addOrderComment('Please deliver after 5pm');
        await checkoutPage.placeOrder();

        await paymentPage.assertOnPage();
        await paymentPage.pay(generateCard(shopUser));

        await paymentConfirmationPage.assertOrderPlaced();
        await paymentConfirmationPage.assertOrderIdShown();

        await shopApi.deleteAccount(shopUser.email, shopUser.password);
    });

    test('TC-SHOP-002 Search: keyword search returns only matching products', async ({ page, productsPage, productDetailPage }) => {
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

    test('TC-SHOP-003 Cart: adding multiple products updates the item count', async ({ productsPage, cartPage }) => {
        await epic('Shopping');
        await feature('Cart');
        await story('Add multiple products');
        await severity(Severity.NORMAL);

        await productsPage.open();
        await productsPage.assertOnPage();

        await productsPage.addProductToCart(0);
        await productsPage.continueShopping();

        await productsPage.addProductToCart(1);
        await productsPage.viewCart();
        await cartPage.assertOnPage();
        await cartPage.assertCartItemsCount(2);

        // the cart page has no overall total, only a total per row, so each row total is checked
        await cartPage.assertProductRow('Blue Top', 'Rs. 500');
        await cartPage.assertProductRow('Men Tshirt', 'Rs. 400');

    });

    test('TC-SHOP-004 Cart: removing a product updates the cart', async ({ productsPage, cartPage }) => {
        await epic('Shopping');
        await feature('Cart');
        await story('Remove product');
        await severity(Severity.NORMAL);

        await productsPage.open();
        await productsPage.addProductToCart(0);
        await productsPage.viewCart();
        await cartPage.assertOnPage();
        await cartPage.assertCartItemsCount(1);

        await cartPage.removeProductFromCart('Blue Top');
        await cartPage.assertCartIsEmpty();
        await cartPage.assertOnPage();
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

    test('TC-SHOP-006 API: GET /api/productsList returns a valid product list', async ({ shopApi }) => {
        await epic('API');
        await feature('Products API');
        await story('List all products');
        await severity(Severity.CRITICAL);

        const body = await shopApi.getProducts();

        expect(body.responseCode).toBe(200);
        expect(body.products.length).toBeGreaterThan(0);

        for (const product of body.products) {
            expect(product).toHaveProperty('id');
            expect(product).toHaveProperty('name');
            expect(product).toHaveProperty('price');
            expect(product).toHaveProperty('brand');
            expect(product).toHaveProperty('category');
        }

        const ids = body.products.map((product) => product.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    test('TC-SHOP-007 API: POST /api/searchProduct returns matching results', async ({ shopApi }) => {
        await epic('API');
        await feature('Products API');
        await story('Search products');
        await severity(Severity.NORMAL);

        const body = await shopApi.searchProducts('top');

        expect(body.responseCode).toBe(200);
        expect(body.products.length).toBeGreaterThan(0);

        for (const product of body.products) {
            const nameAndCategory = (product.name + ' ' + product.category.category).toLowerCase();
            expect(nameAndCategory).toContain('top');
        }
    });

    test('TC-SHOP-008 API: POST /api/searchProduct with missing parameter returns 400', async ({ shopApi }) => {
        await epic('API');
        await feature('Products API');
        await story('Missing parameter');
        await severity(Severity.MINOR);

        const body = await shopApi.searchProductsWithoutKeyword();

        expect(body).toEqual({
            responseCode: 400,
            message: 'Bad request, search_product parameter is missing in POST request.'
        })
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

    test('TC-SHOP-010 Session: authenticated user is redirected away from the login page', async ({ authenticatedShopPage, homePage, shopUser }) => {
        await epic('Auth');
        await feature('Session');
        await story('Redirect logged-in user');
        await severity(Severity.MINOR);

        await authenticatedShopPage.goto('/login');
        await authenticatedShopPage.waitForURL('/');

        await expect(authenticatedShopPage).toHaveURL('/');
        await homePage.assertOnPage();
        await homePage.assertLoggedInAs(shopUser.name);
    });
});
