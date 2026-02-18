class SearchStockPage{
    constructor(page){
        this.page = page;
        this.searchField =page.locator('.rbt-input-main');
        this.searchIcon = page.locator('svg[aria-label="Search Icon"]');
        this.allSuggestions = page.locator('#async-navbar-search a');
        this.openedStockPageHeader = page.locator('.activeTab');
    }
    async searchingStockPage(URL, stocksToSearch){
        await this.page.goto(URL)
        await this.searchField.fill(stocksToSearch);
        
        //await this.allSuggestions.waitFor();
        await this.allSuggestions.filter({hasText:stocksToSearch}).first().waitFor();
        //await this.page.waitForTimeout(5000);
        //store all the auto-suggestions
       // const allSuggestions = this.allSuggestions;
        const allstocks = await this.allSuggestions.allTextContents();
       
        const count = await this.allSuggestions.count();
        console.log("Total suggestions are: "+count);
        
        //select the exact match from enhanced for loop
        for(const RequiredStock of allstocks){
            if(RequiredStock.includes(stocksToSearch)){
                console.log("Required Stock is: "+RequiredStock);
                await this.allSuggestions.filter({hasText:RequiredStock}).click();
                break;
            }
        }
        
        await this.page.waitForTimeout(2000);
        await this.openedStockPageHeader.waitFor();
        
        const openedStockHeaderText = await this.openedStockPageHeader.textContent();
        console.log("Opened Stock Page Header is: "+openedStockHeaderText);
        
    }
}module.exports ={SearchStockPage}