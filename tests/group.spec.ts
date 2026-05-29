import { test, expect, Page } from '@playwright/test';

async function login(page : Page) {
        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user");
        await page.locator("#password").fill("secret_sauce");
        await page.locator("#login-button").click();
        await page.waitForSelector(".title");
}

test.describe('Login Function', () => {
    test.only('Valid Credentials', async ({ page }) => {
        await login(page)
        // await page.goto("https://www.saucedemo.com/");
        // await page.locator("#user-name").fill("standard_user");
        // await page.locator("#password").fill("secret_sauce");
        // await page.locator("#login-button").click();
        // await page.waitForSelector(".title");
        await expect(page.locator(".title")).toHaveText("Products");

        await page.waitForTimeout(3000);
    });

    test('Invalid Credentials', async ({ page }) => {
        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_userx");
        await page.locator("#password").fill("secret_saucex");
        await page.locator("#login-button").click();
        await page.waitForSelector("h3[data-test='error']");
        await expect(page.locator("h3[data-test='error']")).toContainText("do not match");

        await page.waitForTimeout(3000);
    });

});

test.describe('Product Page', () => {
    test('Add to Cart', async ({ page }) => {
        await login(page)
        // await page.goto("https://www.saucedemo.com/");
        // await page.locator("#user-name").fill("standard_user");
        // await page.locator("#password").fill("secret_sauce");
        // await page.locator("#login-button").click();
        // await page.waitForSelector(".title");
        await expect(page.locator(".title")).toHaveText("Products");
        await page.locator("#add-to-cart-sauce-labs-bolt-t-shirt").click();

        await page.waitForTimeout(3000);
    });

});


test.describe('Cart Functionality', () => {
    test.only('Valid Cart Page', async ({ page }) => {
        await login(page)
        // await page.goto("https://www.saucedemo.com/");
        // await page.locator("#user-name").fill("standard_user");
        // await page.locator("#password").fill("secret_sauce");
        // await page.locator("#login-button").click();
        // await page.waitForSelector(".title");
        await expect(page.locator(".title")).toHaveText("Products");
        await page.locator("#add-to-cart-sauce-labs-bolt-t-shirt").click();
        await page.waitForSelector(".shopping_cart_link");
        await page.locator(".shopping_cart_link").click();
        await page.waitForSelector(".title");
        await expect(page.locator(".title")).toHaveText("Your Cart");
        await page.waitForSelector("#checkout");
        await expect(page.locator("#checkout")).toHaveText("Checkout");

        await page.waitForTimeout(3000);
    });

});

