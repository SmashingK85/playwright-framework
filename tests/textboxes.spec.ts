import {test, expect} from '@playwright/test';

test.skip('text box entry', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        await page.locator("#headingOne").click();
        await page.getByText("Text Box").click();
        await expect(page).toHaveTitle("Selenium Practice - Text Box");
        await expect(page.locator("#TextForm h1")).toHaveText("Text Box");

        
        await page.locator("#fullname").fill("john smith");
        //await page.fill("#fullname", "john smith"); //alternate way of using .fill
        await page.locator("#email").fill("test@gmail.com");
        await page.locator("#address").fill("house 123 need twenty plus character");
        await page.locator("#password").fill("password");

        await page.locator(".btn.btn-primary").click();


        await page.waitForTimeout(5000);

    })


test('text box error', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        await page.locator("#headingOne").click();
        await page.getByText("Text Box").click();
        await expect(page).toHaveTitle("Selenium Practice - Text Box");
        await expect(page.locator("#TextForm h1")).toHaveText("Text Box");

        await page.locator(".btn.btn-primary").click();
        await expect(page.locator("#fullname-error")).toBeAttached();
        
        const errorLabel=page.locator("#fullname-error");
        const errorMessage=await errorLabel.textContent();
        console.log(errorMessage);
        expect(errorMessage).toContain("This field is required");


        await page.waitForTimeout(5000);

    })