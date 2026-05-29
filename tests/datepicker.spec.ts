import {test, expect} from '@playwright/test';

test('autosuggesting dropdown', async ({page}) =>
    {
        // await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");
        
        // await page.locator("#dob").fill("1985-12-12");
        // await expect(page.locator("#dob")).toHaveValue("1985-12-12");


        await page.goto("https://www.globalsqa.com/demo-site/datepicker/");
        
        // const frame = page.frameLocator("iframe.demo-frame");
        // await frame.locator("#datepicker").click();
        // await frame.locator("text='11'").click();
        //await expect(page.locator("#dob")).toHaveValue("1985-12-12");

        // await page.locator('iframe').first().contentFrame().locator('#datepicker').click();
        // await page.locator('iframe').first().contentFrame().getByRole('link', { name: '11' }).click();
        // await expect(page.locator('iframe').first().contentFrame().locator('#datepicker')).toHaveValue('05/11/2026');
        
        // const date=new Date();
        // console.log(date);
        // const currentDate = String(date.getDate());
        // await page.locator('iframe').first().contentFrame().getByRole('link', { name: currentDate }).click();
        
        //Set variable for each part of a date
        const today = new Date();
        const currentDay = today.getDate(); //day
        console.log(currentDay);
        const currentMonth = today.getMonth() + 1; //getMoth uses 0 based index format so a +1 is required
        console.log(currentMonth);
        const currentYear = today.getFullYear(); //year
        console.log(currentYear);
        const formattedDate = `${currentMonth}/${currentDay}/${currentYear}`; //combine into required format
        console.log(formattedDate);

        //get the value displayed in a date field
        const datepickerValue = await frame.locator("#datepicker").inpurValue();
        console.log(datepickerValue)

        //convert the variables we want to compare into date objects
        const expectedDate = new Date(formattedDate);
        const actualDate = new Date("datepickerValue");

        //assert that the two do actually match
        expect(actualDate.getTime()).toBe(expectedDate.getTime());
        
        await page.waitForTimeout(3000);

    })