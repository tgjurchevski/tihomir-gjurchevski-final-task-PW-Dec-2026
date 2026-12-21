import { Page, Locator } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class SignupLoginPage extends BaseShopPage {
    readonly signupNameInput: Locator;
    readonly signupEmailInput: Locator;
    readonly signupButton: Locator;

    constructor(page: Page) {
        super(page);
        this.signupNameInput = page.getByPlaceholder('Name');
        this.signupEmailInput = page.locator('.signup-form').getByPlaceholder('Email Address');
        this.signupButton = page.getByRole('button', { name: 'Signup' });

    }

    async open(): Promise<void> {
        await this.page.goto('/login');
    }

    async startSignup(name: string, email: string): Promise<void> {
        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);
        await this.signupButton.click();
    }
}
