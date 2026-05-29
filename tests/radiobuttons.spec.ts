import {test, expect} from '@playwright/test';

test('radio buttons', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        await page.locator("#headingOne").click();
        await page.getByText("Radio Button").click();
        await expect(page).toHaveTitle("Selenium Practice - Radio Button");
        await expect(page.locator("form h1")).toHaveText("Radio Button");

        await expect(page.locator("input[value='igottwo']")).not.toBeChecked();
        await expect(page.locator("input[value='igotthree']")).not.toBeChecked();
        await expect(page.locator("input[value='option3']")).toBeDisabled();

        await page.locator("input[value='igottwo']").check();
        await expect(page.locator("input[value='igottwo']")).toBeChecked();
        await expect(page.locator("#check")).toHaveText("You have checked Yes");

        await page.locator("input[value='igotthree']").check();
        await expect(page.locator("input[value='igotthree']")).toBeChecked();
        await expect(page.locator("#check1")).toHaveText("You have checked Impressive");

        await expect(page.locator("#check")).not.toBeVisible();

        await page.waitForTimeout(5000);

    })


