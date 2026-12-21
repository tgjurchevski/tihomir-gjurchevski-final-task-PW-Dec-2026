import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';
import { ShopCard } from '../../utils/generateUser';

export class PaymentPage extends BaseShopPage {
    readonly nameOnCardInput: Locator;
    readonly cardNumberInput: Locator;
    readonly cvcInput: Locator;
    readonly expiryMonthInput: Locator;
    readonly expiryYearInput: Locator;
    readonly payButton: Locator;

    constructor(page: Page) {
        super(page);
        this.nameOnCardInput = page.locator('[name="name_on_card"]');
        this.cardNumberInput = page.locator('[name="card_number"]');
        this.cvcInput = page.getByPlaceholder('ex. 311');
        this.expiryMonthInput = page.getByPlaceholder('MM');
        this.expiryYearInput = page.getByPlaceholder('YYYY');
        this.payButton = page.getByRole('button', { name: 'Pay and Confirm Order' });
    }

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL(/payment/);
        await expect(this.payButton).toBeVisible();
    }

    async pay(card: ShopCard): Promise<void> {
        await this.nameOnCardInput.fill(card.nameOnCard);
        await this.cardNumberInput.fill(card.cardNumber);
        await this.cvcInput.fill(card.cvc);
        await this.expiryMonthInput.fill(card.expiryMonth);
        await this.expiryYearInput.fill(card.expiryYear);
        await this.payButton.click();
    }
}