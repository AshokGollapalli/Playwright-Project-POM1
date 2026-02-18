const {test, expect} = require('@playwright/test');
class OrderPlaced{

    constructor(page)
    {
        this.page = page;
        this.orderConfirmation = page.locator(".hero-primary");
        this.orderIDLabel = page.locator("label.ng-star-inserted");
        this.myOrdersButton = page.locator("button[routerlink='/dashboard/myorders']");
        this.waitForOrdersPage = page.locator('div[class="ng-star-inserted"]'); 
        this.ordersTableRows = page.locator("tbody tr th");
        this.orderDetailsID = page.locator(".email-title");
        this.ThankYouText = page.getByText('Thank you for Shopping With Us');

    }

     async OrderConfirmationText(){
        const orderConfirmation = await this.orderConfirmation.textContent();
        expect(orderConfirmation).toContain("Thankyou for the order."); 
        const orderID = await this.orderIDLabel.textContent();
        const orderID1 = orderID.trim().split(" ")[1];

        console.log("Order ID is "+ orderID1);
        await this.myOrdersButton.click();
        await this.waitForOrdersPage.waitFor();

        const rows = await this.ordersTableRows.count();
            for(let k=0 ; k < rows ; k++) {
                 if (await this.ordersTableRows.nth(k).textContent() === orderID1) {
                  await this.page.locator("tbody tr").nth(k).locator(".btn.btn-primary").click();
                  const orderDetailsID = await this.orderDetailsID.textContent();
                  expect(orderID.includes(orderDetailsID));
                 console.log("Order found in orders list");
                 break;
                 }   else {
                      console.log("Order not found in orders list");  
                 }

            }
await this.ThankYouText.waitFor();
 const ordSummary = await this.ThankYouText.textContent();
        console.log("Order summary details: "+ ordSummary);
 
}
}module.exports ={OrderPlaced};