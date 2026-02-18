const {SearchStockPage} = require('./SearchStockPage');


class NSEPOManager{
    constructor(page){
        this.page = page;
        this.searchStockPage = new SearchStockPage(this.page);

    }
}module.exports ={NSEPOManager}