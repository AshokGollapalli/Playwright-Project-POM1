const { AddEmployeePage } = require('./AddNewEmployeeORM');
const {LoginPage} = require('./LoginPageORM');
const {SearchEmployeeORM} = require('./SearchEmployeeORM1');
const {DeleteAnEmployeePage} = require('./DeleteEmployee');



class ORMPOManager {
    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.addEmployeePage = new AddEmployeePage(this.page);
        this.searchEmployeePage = new SearchEmployeeORM(this.page);
        this.deleteEmployeePage = new DeleteAnEmployeePage(this.page);

    }

    getLoginPage(){

        return this.loginPage;
    }
    getAddEmployeePage(){
        return this.addEmployeePage;
    }
    getSearchEmployeeORM(){
        return this.searchEmployeePage;
    }
    getDeleteAnEmployeePage(){
        return this.deleteEmployeePage;
    }
    
}module.exports = {ORMPOManager};