const {LoginPage} = require('./LoginPage');
const {DashBoard} = require('./DashBoard');
const {CartPage} = require('./CartPage');
const {OrderPlaced} = require('./OrderPlaced');
class POManager{

    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashBoard = new DashBoard(this.page);
        this.cartPage = new CartPage(this.page);
        this.orderPlaced = new OrderPlaced(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashBoard() {
        return this.dashBoard;
    }

    getCartPage() {
        return this.cartPage;
    }

    getOrderPlaced() {
        return this.orderPlaced;
    }
}
module.exports = {POManager};