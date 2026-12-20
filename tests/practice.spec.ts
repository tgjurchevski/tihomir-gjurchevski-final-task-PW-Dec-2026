import { test, expect } from '@playwright/test';

test('home page opens', async ({ page }) => {
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page).toHaveURL(/login/);
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
})