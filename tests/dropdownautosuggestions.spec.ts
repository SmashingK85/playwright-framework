import {test, expect} from '@playwright/test';

test('autosuggesting dropdown', async ({page}) =>
    {
        await page.goto("https://www.amazon.co.uk");
        
        await page.locator("#twotabsearchtextbox").fill("book");
        await page.waitForSelector(".left-pane-results-container");
        await expect(page.locator(".left-pane-results-container")).toBeVisible();
        const countOptions = await page.locator("[id*='sac-suggestion-row']").count();
        console.log(countOptions);
        await expect(page.locator("[id*='sac-suggestion-row']")).toHaveCount(20);

        const optionsText = await page.locator("[id*='sac-suggestion-row']").allTextContents();
        console.log(optionsText);
        await expect(page.locator("[id*='sac-suggestion-row']", {hasText: 'bookmark'}).first()).toBeVisible();
        //await page.locator("[id*='sac-suggestion-row']", {hasText: 'bookmark'}).first().click();

        //Looping forf the expected option:
        // const optionsAll = await page.locator("[id*='sac-suggestion-row']").all();
        // for (const option of optionsAll) 
        // {
        //     const text = await option.textContent();
        //     if (text && text.includes("bookmark")) 
        //     {
        //         await option.click();
        //         break;
        //     }
        // }
        
        await page.waitForTimeout(3000);

    })