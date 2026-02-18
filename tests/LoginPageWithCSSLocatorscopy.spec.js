const {test, expect} = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
const dataset = JSON.parse(JSON.stringify(require('../Utils/PlaceOrderData.json')));
   

test('loginPageWithCSSSelectors', async ({page})=> {

    
    //const products = page.locator(".card-body");
    const pOManager = new POManager(page);
    const loginPage = pOManager.getLoginPage();
    const dashBoard = pOManager.getDashBoard();
    const cartPage = pOManager.getCartPage();
    const orderPlaced = pOManager.getOrderPlaced();

// landing on URL
await loginPage.goto(dataset.url);

//Providing login details
await loginPage.validLogin(dataset.username, dataset.passWord);

//searching for a product and adding to cart
await dashBoard.searchProductAddToCart(dataset.productName);

//navigating to cart page
await dashBoard.navigateToCart();

//want to select an item from list of items
//verify if the selected item is present in cart
await cartPage.VerifyItemCart(dataset.productName);

//place the order
await cartPage.PlaceOrder();

//verify if order is placed
await orderPlaced.OrderConfirmationText();


 
}); 