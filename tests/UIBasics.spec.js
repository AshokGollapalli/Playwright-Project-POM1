const {test,expect} = require('@playwright/test');


test('FirstPlayWrightTest', async ({browser})=> 
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://demowebshop.tricentis.com/");
//get title and put an assertion
console.log(await page.title());
await page.screenshot({path:'screenshot.png'});
});  


test('FirstPlayWrightTest1', async ({page})=> 
{
await page.goto("https://google.com/");
//get title and put an assertion
console.log(await page.title());
await page.screenshot({path:'screenshot.png'}); 
//use assertion to verify title
//use await here
await expect(page).toHaveTitle(/Google/);
});  