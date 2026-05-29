import {test, expect} from '@playwright/test';

test('assertions2', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        await page.locator("#name").fill("test user");
        await page.locator("#email").fill("testemail@gmail.com");
        await expect(page.locator("#name")).toHaveValue("test user");
        
        await page.locator("#gender").check();
        await expect(page.locator("#gender")).toBeChecked();

        await page.locator("#hobbies").check();
        await expect(page.locator("#hobbies")).toBeChecked();
        
        await page.waitForTimeout(5000);

    })