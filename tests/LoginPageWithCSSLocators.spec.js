const {test, expect} = require('@playwright/test');

test('loginPageWithCSSSelectors', async ({page})=> {

    const email = "ashokgollapally@gmail.com";
    const passWord = "Ashok@123";
    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//Providing login details
await page.locator("#userEmail").fill(email);
await page.locator("#userPassword").fill(passWord);
await page.locator("#login").click();

//wait till products are loaded
await page.locator(".card-body").first().waitFor();

//verify that user is logged in by checking for presence of logout button       
await expect(page.locator("label[routerlink='/dashboard']")).toBeVisible();

//want to select an item from list of items
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles);
const count = await products.count();

for(let i=0 ; i< count; i++)
{
    if(await products.nth(i).locator("b").textContent() === productName){
        await products.nth(i).locator("text = Add To Cart").click();
        break;
    } else{
        console.log("product not found");
    }
}
//go to cart page
await page.locator("[routerlink*='cart']").click();

await page.locator("button.btn.btn-primary").nth(2).waitFor();
const itemNumber = await page.locator(".itemNumber").textContent();
const referenceID = itemNumber.trim().split("#")[1];
console.log("Number of items in cart "+ referenceID);
//verify if the selected item is present in cart
const bool = await page.locator("h3:has-text('"+productName+"')").isVisible();
expect(bool).toBeTruthy();
await page.locator(".btn.btn-primary").nth(2).click();


//verify checkout page
await page.locator(".payment__title").nth(0).waitFor();




//Verify creadit card is selected by default
 expect(page.locator(".icon.icon-credit-card").first().isEnabled()).toBeTruthy();
 page.locator("label[type= 'text']").allTextContents().then( console.log);

//fill country as india
await page.locator("[placeholder='Select Country']").pressSequentially("ind",{delay:100});
//await page.locator("input[placeholder='Select Country']").selectOption(' India');

const dropdownOptions = await page.locator(".ta-results");
await dropdownOptions.waitFor();

const dropdownCount = await dropdownOptions.locator("button").count();
//select india from the list
for (let j= 0; j < dropdownCount; j++) {

    const text = await dropdownOptions.locator("button").nth(j).textContent();
    if (text === " India") {
        await dropdownOptions.locator("button").nth(j).click();
         console.log("Selected country is "+ text);
        break;          
    }

}
//place the order
await page.locator(".btnn").click();

//verify if order is placed
const orderConfirmation = await page.locator(".hero-primary").textContent();
expect(orderConfirmation).toContain("Thankyou for the order."); 
const orderID = await page.locator("label.ng-star-inserted").textContent();
const orderID1 = orderID.trim().split(" ")[1];

console.log("Order ID is "+ orderID1);
await page.locator("button[routerlink='/dashboard/myorders']").click();

await page.locator('div[class="ng-star-inserted"]').waitFor();
 const rows = await page.locator("tbody tr th").count();
 for(let k=0 ; k < rows ; k++) {
    if (await page.locator("tbody tr th").nth(k).textContent() === orderID1) {
        await page.locator("tbody tr").nth(k).locator(".btn.btn-primary").click();
        const orderDetailsID = await page.locator(".email-title").textContent();
        expect(orderID.includes(orderDetailsID));
        console.log("Order found in orders list");
        break;
    }   else {
        console.log("Order not found in orders list");  
    }

 }
await page.getByText('Thank you for Shopping With Us').waitFor();
 const ordSummary = await page.getByText('Thank you for Shopping With Us').textContent();
 console.log("Order summary details: "+ ordSummary);
 
}); 