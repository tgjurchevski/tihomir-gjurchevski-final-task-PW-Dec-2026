import { test as base } from '@playwright/test';
import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
import { ProductsPage } from '../pages/automationExercise/ProductsPage';
import { ProductDetailPage } from '../pages/automationExercise/ProductDetailPage';
import { CartPage } from '../pages/automationExercise/CartPage';
export { expect } from '@playwright/test';
import { ShopApiClient } from '../utils/shopApiClient';
import { SignupLoginPage } from '../pages/automationExercise/SignupLoginPage';
import { AccountCreationPage } from '../pages/automationExercise/AccountCreationPage';
import { CheckoutPage } from '../pages/automationExercise/CheckoutPage';
import { PaymentPage } from '../pages/automationExercise/PaymentPage';
import { PaymentConfirmationPage } from '../pages/automationExercise/PaymentConfirmationPage';


type PageObjects = {
    homePage: ShopHomePage;
    productsPage: ProductsPage;
    productDetailPage: ProductDetailPage;
    cartPage: CartPage;
    shopApi: ShopApiClient;
    signupLoginPage: SignupLoginPage;
    accountCreationPage: AccountCreationPage;
    checkoutPage: CheckoutPage;
    paymentPage: PaymentPage;
    paymentConfirmationPage: PaymentConfirmationPage;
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

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    shopApi: async ({ request }, use) => {
        await use(new ShopApiClient(request));
    },
    signupLoginPage: async ({ page }, use) => {
        await use(new SignupLoginPage(page));
    },
    accountCreationPage: async ({ page }, use) => {
        await use(new AccountCreationPage(page));
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },
    paymentPage: async ({ page }, use) => {
        await use(new PaymentPage(page));
    },
    paymentConfirmationPage: async ({ page }, use) => {
        await use(new PaymentConfirmationPage(page));
    },
});


