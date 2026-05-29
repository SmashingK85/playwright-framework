import {test, expect} from '@playwright/test';

test('custom dropdown', async ({page}) =>
    {
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await page.getByPlaceholder("Username").fill("Admin");
        await page.getByPlaceholder ("Password").fill("admin123");
        await page.locator("button[type='submit']").click();

        await expect (page.locator(".oxd-topbar-header-title")).toBeVisible();

        await page.locator(".oxd-userdropdown-tab").click();
        await page.locator("[role='menuitem']", {hasText: 'support'}).click();
        await expect(page.locator(".orangehrm-sub-title")).toHaveText("Customer Support");

        await page.locator(".oxd-main-menu-item--name", {hasText: 'Leave'}).click();

        await page.waitForSelector(".oxd-multiselect-wrapper .oxd-select-text-input");
        await page.locator(".oxd-multiselect-wrapper .oxd-select-text-input").click();

        await page.locator(".oxd-select-option", {hasText: 'Cancelled'}).click();
        await page.waitForSelector(".oxd-multiselect-chips-selected");
        await expect(page.locator(".oxd-multiselect-chips-selected", {hasText: 'Cancelled'})).toBeVisible();

        await page.waitForTimeout(3000);

    })