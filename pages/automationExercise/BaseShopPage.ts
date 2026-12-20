import { Page } from '@playwright/test';

// The public site sometimes answers with a "heavy load (queue full) page", to pass, repeat the tests
export class BaseShopPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto(path: string): Promise<void> {
        await this.page.goto(path);
    }
}
