class DashBoard{

    constructor(page){
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cartLink = page.locator("[routerlink*='cart']");
        this.waitforCartPage = page.locator("button.btn.btn-primary");

    }

async searchProductAddToCart(productName){
   // await this.products.first().waitFor();

    const titles = await this.productsText.allTextContents();
    console.log(titles);
    const count = await this.products.count();

for(let i=0 ; i< count; i++)
{
    if(await this.products.nth(i).locator("b").textContent() === productName){
        await this.products.nth(i).locator("text = Add To Cart").click();
        break;
    } else{
        console.log("product not found");
    }
}


    }
    async navigateToCart(){
        //go to cart page
        await this.cartLink.click();
        await this.waitforCartPage.nth(2).waitFor();
    }

} 
module.exports = {DashBoard};