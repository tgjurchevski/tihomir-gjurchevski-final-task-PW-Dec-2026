import { Page, Locator, expect } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';
import { ShopUser } from '../../utils/generateUser';

export class CheckoutPage extends BaseShopPage {
    readonly addressDetailsHeading: Locator;
    readonly deliveryAdress: Locator;
    readonly placeOrderLink: Locator;
    readonly orderCommentInput: Locator;


    constructor(page: Page) {
        super(page);
        this.addressDetailsHeading = page.getByRole('heading', { name: 'Address Details' });
        this.deliveryAdress = page.locator('#address_delivery');
        this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
        this.orderCommentInput = page.locator('[name="message"]');
    }

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL(/checkout/);
        await expect(this.addressDetailsHeading).toBeVisible();
    }

    async assertDeliveryAddress(user: ShopUser): Promise<void> {
        await expect(this.deliveryAdress).toContainText(`Mr. ${user.firstName} ${user.lastName}`);
        await expect(this.deliveryAdress).toContainText(user.address);
        await expect(this.deliveryAdress).toContainText(user.city);
        await expect(this.deliveryAdress).toContainText(user.state);
        await expect(this.deliveryAdress).toContainText(user.zipcode);
        await expect(this.deliveryAdress).toContainText(user.country);
        await expect(this.deliveryAdress).toContainText(user.mobileNumber);
    }

    async addOrderComment(comment: string): Promise<void> {
        await this.orderCommentInput.fill(comment);
        await expect(this.orderCommentInput).toHaveValue(comment);
    }



    async placeOrder(): Promise<void> {
        await this.placeOrderLink.click();
    }
}