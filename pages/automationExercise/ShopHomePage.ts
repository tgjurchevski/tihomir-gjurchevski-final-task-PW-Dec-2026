import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class ShopHomePage extends BaseShopPage {
    readonly subscriptionHeading: Locator;
    readonly subscriptionInput: Locator;
    readonly subscriptionButton: Locator;
    readonly subscriptionSuccessMessage: Locator;
    readonly loggedInAsText: Locator;
    readonly signupLoginLink: Locator;



    constructor(page: Page) {
        super(page);
        this.subscriptionHeading = page.getByRole('heading', { name: 'Subscription' });
        this.subscriptionInput = page.getByPlaceholder('Your email address');
        this.subscriptionButton = page.locator('#subscribe');
        this.subscriptionSuccessMessage = page.getByText('You have been successfully subscribed!');
        this.loggedInAsText = page.locator('a', { hasText: 'Logged in as' });
        this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    }


    async open(): Promise<void> {
        await this.page.goto('/');
    }

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveTitle('Automation Exercise');
    }

    async subscribe(email: string): Promise<void> {
        await this.subscriptionInput.fill(email);
        await this.subscriptionButton.click();
    }

    async assertSubscriptionSuccess(): Promise<void> {
        await expect(this.subscriptionSuccessMessage).toBeVisible();
    }

    async assertLoggedInAs(name: string): Promise<void> {
        await expect(this.loggedInAsText).toHaveText(`Logged in as ${name}`);
    }

    async goToSignupLogin(): Promise<void> {
        await this.signupLoginLink.click();
    }
}