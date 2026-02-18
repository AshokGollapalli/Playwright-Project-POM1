const{test,expect} = require('@playwright/test');
const {ORMPOManager} = require('../ORMPageOjects/ORMPOManager');
const ormData = JSON.parse(JSON.stringify(require('../Utils/OrmInputData.json')));  


test('OrangHRMApplication', async({page})=>{
    const ormPOManager = new ORMPOManager(page);
    const loginPage = ormPOManager.getLoginPage();
    const addEmployeePage = ormPOManager.getAddEmployeePage();
    const searchingEmployeePage = ormPOManager.getSearchEmployeeORM();
    const deleteEmployeePage = ormPOManager.getDeleteAnEmployeePage();

    // Log in to Orange HRM Application
    await page.goto(ormData.url);
    await loginPage.validLogin(ormData.username, ormData.passWord);
    
    

    //add an employee – Navigate to PIM > Add Employee, fill in required details, and save the record.
   
    const FirstName = ormData.FirstName;
    const MiddleName = ormData.MiddleName;
    const LastName = ormData.LastName;
    const EmployeeID = ormData.EmployeeID;
    await addEmployeePage.addEmployee(FirstName, MiddleName, LastName, EmployeeID);
    
  
    
    
    //Search for Employee – Search for a newly created employee using their Employee ID or Name in the Employee List.
    await searchingEmployeePage.searchEmployee(FirstName, EmployeeID);

      await deleteEmployeePage.deleteEmployee(FirstName, EmployeeID);

  
    

})