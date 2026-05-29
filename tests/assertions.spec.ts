import {test, expect} from '@playwright/test';

test('assertions1', async ({page}) =>
    {
        await page.goto("https://www.saucedemo.com/");
        await expect(page).toHaveTitle("Swag Labs");
        await expect(page).toHaveURL("https://www.saucedemo.com/");
        const logo=page.locator(".login_logo");
        await expect(logo).toBeVisible();
        const userName=page.locator("#user-name");
        await expect(userName).toBeEnabled();
        const userNames=page.locator("#login_credentials h4");
        await expect(userNames).toHaveText("Accepted usernames are:");
        const passwordHeading=page.locator(".login_password h4");
        await expect(passwordHeading).toContainText("users"); //check specified text exists within element text
        const attributeValue=page.locator("#user-name");
        await expect(attributeValue).toHaveAttribute('placeholder', 'Username'); //check specified attribute in html exists
        await expect(attributeValue).toHaveClass("input_error form_input");

        await expect(page.locator("#login_credentials h4")).toHaveText("Accepted usernames are:"); //assertion without setting a variable first
        //await page.waitForTimeout(5000);

    })