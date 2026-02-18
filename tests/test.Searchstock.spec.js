const{test,expect} = require('@playwright/test')
const {NSEPOManager} = require('../NSEPageObjectives/NSEPOManager');
const nseData = JSON.parse(JSON.stringify(require('../Utils/NSEData.json')));

test("SearchingRequiredStock", async({page})=>{
    const nsePOManager =new NSEPOManager(page);
    const searchStockPage = nsePOManager.searchStockPage;
    const url = nseData.URL;
    const stocksToSearch = nseData.StocksToSearch;
    //Open NSE INdia Site
    await searchStockPage.searchingStockPage(url, stocksToSearch);


})
