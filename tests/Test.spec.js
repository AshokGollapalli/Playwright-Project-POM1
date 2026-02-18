const { test } = require('@playwright/test');


test('TestLocator', async ({ page })=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await  page.locator("#password").fill("secret_sauce");
    await page.locator("[type='submit']").click();



});