const {test,except} = require('@playwright/test');
test("Display links", async ({page})=>{

    await page.goto("https://www.demoblaze.com/index.html");
    const allLinks = await page.$$('#tbodyid h4 a');        
    for(const link of allLinks){
        const linkText = await link.textContent();
        console.log(linkText);
    }
})