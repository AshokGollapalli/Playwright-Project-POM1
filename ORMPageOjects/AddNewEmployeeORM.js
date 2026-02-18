class AddEmployeePage {
    constructor(page){
        this.page = page;
            this.PIMMenu = page.getByText('PIM');
            this.AddEmployeeMenu = page.getByText('Add Employee');
            this.FirstName = page.getByPlaceholder('First Name');
            this.MiddleName = page.getByPlaceholder('Middle Name');
            this.LastName = page.getByPlaceholder('Last Name');
            this.EmployeeID = page.locator('.oxd-input').nth(4);
            this.SaveButton = page.getByRole('button',{name:'Save'});
            this.EmpFullName = page.getByText('Employee Full Name');

    }
    async addEmployee(FirstName, MiddleName, LastName, EmployeeID){
        //Add New Employee – Navigate to PIM > Add Employee, fill in required details, and save the record.
    
    await this.PIMMenu.click();
    await this.AddEmployeeMenu.click();
    await this.FirstName.fill(FirstName);
    await this.MiddleName.fill(MiddleName);
    await this.LastName.fill(LastName);
    const EmployeeIDDisp = await this.EmployeeID.fill(EmployeeID);
    console.log("Employee ID is: "+ EmployeeIDDisp);
    await this.SaveButton.click();
    await this.page.waitForTimeout(2000);
    await this.EmpFullName.isVisible();

    }

} module.exports = {AddEmployeePage};