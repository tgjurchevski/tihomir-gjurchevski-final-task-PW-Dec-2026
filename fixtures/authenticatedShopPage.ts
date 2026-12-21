import { Page } from '@playwright/test';
import { test as base } from './pages.fixtures';
import { generateUser, ShopUser } from '../utils/generateUser';
export { expect } from './pages.fixtures';

type AuthenticationFixtures = {
    shopUser: ShopUser;
    authenticatedShopPage: Page;
};
export const test = base.extend<AuthenticationFixtures>({
    shopUser: async ({ }, use) => {
        await use(generateUser());
    },

    authenticatedShopPage: async ({ page, shopUser, signupLoginPage, accountCreationPage, shopApi }, use) => {
        await signupLoginPage.open();
        await signupLoginPage.startSignup(shopUser.name, shopUser.email);
        await accountCreationPage.assertOnPage();
        await accountCreationPage.fillAccountForm(shopUser);
        await accountCreationPage.createAccount();
        await accountCreationPage.assertAccountCreated();
        await accountCreationPage.continue();

        await use(page);

        // cleanup after use() works like test.afterEach, but only for tests that use this fixture
        await shopApi.deleteAccount(shopUser.email, shopUser.password);
    },

});