
const { test } = require('@playwright/test');


test('PlayWrightLocators', async ({ page })=>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
   // await page.getByLabel("Name").locator("input").fill("Ashok");
    //await page.locator("input.form-control.ng-pristine.ng-invalid.ng-touched").fill("Ashok");
   // await page.locator("input[name='email']").fill("Ashok@123");

   await page.getByLabel("Check me out if you Love IceCreams!").check();
   await page.getByLabel("Student").click();
   await page.getByRole("button",{name: "Submit"}).click();
   //put assertion to verify successful submission
   await page.getByText(" The Form has been submitted successfully!.").click();
    //want to pause for 3 seconds
    await page.pause();


});