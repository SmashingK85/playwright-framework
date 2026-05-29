import { test, Page, chromium, Browser } from '@playwright/test';

let browser : Browser;
let page : Page;


test.describe("Hooks", ()=> {
    test.beforeAll(async()=> {
        console.log("launch Browser");
        browser = await chromium.launch({headless:false});
        page = await browser.newPage();
    })

    test.afterAll(async()=> {
        console.log("close Browser");
        await browser.close();
    })

        test.beforeEach(async()=> {
        console.log("launch URL");
        await page.goto("https://www.google.com/");
        await page.getByRole('button', { name: 'Accept all' }).click();
    })

        test.afterEach(async()=> {
        console.log("test completed");
    })


    test("Test 1 : Google book stores", async()=> { //no need for "page" in async ({ page }) since its set globally
      
      await page.fill("textarea[aria-label='Search']", "Book Stores");
      await page.keyboard.press('Enter');
      console.log("Test 1 completed");

    })

    test("Test 2 : Google Train times", async()=> { //no need for "page" in async ({ page }) since its set globally
      
      await page.fill("textarea[aria-label='Search']", "Train times");
      await page.keyboard.press('Enter');
      console.log("Test 2 completed");

    })

})





// test.beforeAll(async ({ browser }) => {
//   // Runs once — e.g. create a shared browser context
// });

// test.beforeEach(async ({ page }) => {
//   await page.goto('https://www.google.com');
// });

// test.afterEach(async ({ page }, testInfo) => {
//   if (testInfo.status !== 'passed') {
//     await page.screenshot({ path: `failure-${testInfo.title}.png` });
//   }
// });

// test.afterAll(async () => {
//   // Cleanup shared resources
// });

// test('homepage has title', async ({ page }) => {
//   await expect(page).toHaveTitle(/Example/);
// });