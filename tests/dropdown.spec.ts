import {test, expect} from '@playwright/test';

test('standard dropdown', async ({page}) =>
    {
        await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        await page.locator("#state").selectOption("NCR");
        await page.locator("#state").selectOption({label : "Uttar Pradesh"}); //select by targeting visible text
        await page.locator("#state").selectOption({index : 3}); //select by targeting visible text

        //another way of writing the script:
        await page.selectOption('#state', {label : 'Haryana'});

        //Assert correct option selected with inputValue() method
        const selectedOption = await page.locator("#state").inputValue();
        expect (selectedOption).toBe("Haryana");

        //Assert correct option selected with textContent() method (uses visible text)
        const selectedOption2 = await page.locator("#state option:checked").textContent();
        expect (selectedOption2).toBe("Haryana");

        //Validate number of items in the menu list
        const numberOfItems = await page.locator("#state option").count();
        console.log(numberOfItems);
        expect (numberOfItems).toBe(5);

        await page.waitForTimeout(5000);

    })

test.only('amazon standard dropdown', async ({page}) =>
    {
        await page.goto("https://www.amazon.co.uk/");
        await page.locator("#searchDropdownBox").selectOption("search-alias=alexa-skills"); //select by option
        await page.locator("#searchDropdownBox").selectOption({label : 'Amazon Devices'});  //select by visible text
        await page.locator("#searchDropdownBox").selectOption({index : 3});  //select by index

        //another way of writing the script:
        await page.selectOption('#searchDropdownBox', {label : 'Amazon Global Store'});

        //Assert correct option selected with inputValue() method (uses value attribute)
        const selectedOption = await page.locator("#searchDropdownBox").inputValue();
        expect (selectedOption).toBe("search-alias=amazon-global-store");

        //Assert correct option selected with textContent() method (uses visible text)
        const selectedOption2 = await page.locator("#searchDropdownBox option:checked").textContent();
        expect (selectedOption2).toBe("Amazon Global Store");

        //Validate number of items in the menu list
        const numberOfItems = await page.locator("#searchDropdownBox option").count();
        console.log(numberOfItems);
        expect (numberOfItems).toBe(53);

        await page.waitForTimeout(5000);

    })

