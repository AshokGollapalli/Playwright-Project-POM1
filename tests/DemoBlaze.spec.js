const{test,expect} = require('@playwright/test');
const { clear } = require('console');

test("Demolaze",async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    await page.click("id=login2");
    await page.fill('#loginusername',"pavanol");
    await page.fill('#loginpassword',"test@123");
    await page.click("button:has-text('Log in')");
    await page.waitForTimeout(3000);
    const logoutLink = await page.locator('#logout2');
    
    await expect(logoutLink).toBeVisible();
    
})