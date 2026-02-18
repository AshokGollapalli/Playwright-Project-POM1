const {test, expect} = require('@playwright/test');

test('All Links Test', async ({page})=> {
    await page.goto("https://www.demoblaze.com/index.html");
    const allLinks = await page.$$('a');
    for (const link of allLinks) {
        const linkText = await link.textContent();
        console.log(linkText);
    }   

}
)