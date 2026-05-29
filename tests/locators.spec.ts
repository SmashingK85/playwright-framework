import {test, expect} from '@playwright/test';

test.skip('locators practice1', async ({page}) =>
    {
        await page.goto("https://www.amazon.co.uk/");
        //await page.getByRole('searchbox',{name : 'Search Amazon.co.uk'}).fill("laptop");
        //await page.getByRole('button',{name : 'Go', exact: true}).click();
        //await page.waitForTimeout(5000);
        await page.getByText("Customer Service").click();
        await page.waitForTimeout(5000);

    })


test.skip('locators practice2', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        const labelName = page.getByLabel("Name:");
        await expect(labelName).toBeVisible();
        await page.getByPlaceholder("First Name").fill("John Smith");
        await page.waitForTimeout(2000);
        await page.getByTitle("back to Selenium Tutorial").click();
        await page.waitForTimeout(5000);

    })


test.skip('locators practice3', async ({page}) =>
    {
        await page.goto("https://www.flipkart.com/");
        await page.getByAltText("office building").click();
        await page.waitForTimeout(5000);

    })


test('locators practice4', async ({page}) =>
    {
        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user"); //id locator
        await page.locator("input[type='password']").fill("secret_sauce"); //attribute locator (attribute within tag)
        await page.locator(".submit-button.btn_action").click(); //class locator
        //await page.locator("//input[@id='login-button']").click(); //Xpath with attribute
        //await page.locator("//a[text()='Amazon Basics]"); //Xpath with text (amazon example)
        await page.waitForTimeout(5000);

    })


