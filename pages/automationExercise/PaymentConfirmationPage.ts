import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class PaymentConfirmationPage extends BaseShopPage {
    readonly orderPlacedHeading: Locator;
    readonly downloadInvoiceLink: Locator;

    constructor(page: Page) {
        super(page);
        this.orderPlacedHeading = page.getByRole('heading', { name: 'Order Placed!' });
        this.downloadInvoiceLink = page.getByRole('link', { name: 'Download Invoice' });
    }

    async assertOrderPlaced(): Promise<void> {
        await expect(this.page).toHaveURL(/payment_done/);
        await expect(this.orderPlacedHeading).toBeVisible();
    }

    async assertOrderIdShown(): Promise<void> {
        await expect(this.downloadInvoiceLink).toHaveAttribute('href', /download_invoice/);
    }

}