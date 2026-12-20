import { test, expect } from '@playwright/test';
import { epic, feature, story, severity, Severity } from 'allure-js-commons';
import { generateUser } from '../utils/generateUser';
import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';

test.describe('Final task: e-commerce shopping flow', () => {
    // test describe groups all of the tests of the e-commerce shopping flow for the final task

    test.only('TC-SHOP-009 Subscription: subscribing from the footer shows a success message', async ({ page }) => {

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
