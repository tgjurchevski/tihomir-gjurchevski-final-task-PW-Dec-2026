import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';
import { ShopUser } from '../../utils/generateUser';

export class AccountCreationPage extends BaseShopPage {
    readonly heading: Locator;
    readonly titleMr: Locator;
    readonly passwordInput: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly addressInput: Locator;
    readonly countrySelect: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;
    readonly accountCreatedMessage: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        super(page);
        this.heading = page.getByRole('heading', { name: 'Enter Account Information' });
        this.titleMr = page.getByLabel('Mr.');
        this.passwordInput = page.locator('#password');
        this.firstNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.addressInput = page.locator('#address1');
        this.countrySelect = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipcodeInput = page.locator('#zipcode');
        this.mobileNumberInput = page.locator('#mobile_number');
        this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
        this.accountCreatedMessage = page.getByText('Account Created!');
        this.continueButton = page.getByRole('link', { name: 'Continue' });
    }

    async assertOnPage(): Promise<void> {
        await expect(this.heading).toBeVisible();
    }

    async fillAccountForm(user: ShopUser): Promise<void> {
        await this.titleMr.check();
        await this.passwordInput.fill(user.password);
        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.addressInput.fill(user.address);
        await this.countrySelect.selectOption(user.country);
        await this.stateInput.fill(user.state);
        await this.cityInput.fill(user.city);
        await this.zipcodeInput.fill(user.zipcode);
        await this.mobileNumberInput.fill(user.mobileNumber);
    }

    async createAccount(): Promise<void> {
        await this.createAccountButton.click();
    }

    async assertAccountCreated(): Promise<void> {
        await expect(this.accountCreatedMessage).toBeVisible();
    }

    async continue(): Promise<void> {
        await this.continueButton.click();
        await this.page.waitForURL('/');
    }
}
