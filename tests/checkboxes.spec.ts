import {test, expect} from '@playwright/test';

test.skip('checkboxes', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        await page.locator("#headingOne").click();
        await page.getByText("Check Box").click();
        await expect(page).toHaveTitle("Selenium Practice - Check Box");

        await page.locator("#bs_1 .plus").first().click();
        await expect(page.locator("#c_bs_1")).not.toBeChecked();

        await page.locator("#c_bs_1").check();
        await expect(page.locator("#c_bs_1")).toBeChecked();

        await page.locator("#c_bf_1").uncheck();
        await expect(page.locator("#c_bf_1")).not.toBeChecked();

        await page.waitForTimeout(5000);

    })


test('amazon checkboxes', async ({page}) =>
    {
        await page.goto("https://www.amazon.co.uk/");
        await page.locator("#twotabsearchtextbox").fill("book"); 
        await page.locator("#nav-search-submit-button").click();
        await page.waitForSelector("h2.a-size-base span.a-text-bold");
        await expect(page.locator("h2.a-size-base span.a-text-bold")).toContainText(/book/i); //regular expression searching for "book"
        await page.locator("//span[text()='English']").click();

        await page.waitForTimeout(5000);

    })