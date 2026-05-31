import {test, expect} from '@playwright/test';

test('accordions', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        await page.locator("#headingOne").click();
        await page.getByText("Text Box").click();
        await expect(page).toHaveTitle("Selenium Practice - Text Box");
        await expect(page.locator("#TextForm h1")).toHaveText("Text Box");

        await page.waitForTimeout(5000);

    })