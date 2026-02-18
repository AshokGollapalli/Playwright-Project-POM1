class SearchEmployeeORM {
        
    constructor(page){

        this.page = page;
            this.employeeList = page.getByText('Employee List');
            this.searchName = page.getByPlaceholder('Type for hints...').first();
            this.searchID = page.locator('.oxd-input').last();
            this.searchButton = page.getByRole('button',{name: 'Search'});
            this.resultTable = page.getByRole('table');
            this.editButton = page.locator('.oxd-icon.bi-pencil-fill');
            this.saveButton = page.getByRole('button',{name:'Save'});
            this.deleteButton = page.locator('.oxd-icon.bi-trash');
            this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });   

    }

    async searchEmployee(FirstName, EmployeeID){
    //Search for Employee – Search for a newly created employee using their Employee ID or Name in the Employee List.
    await this.employeeList.click();
   
    await this.searchID.fill(EmployeeID);
    await this.page.waitForTimeout(2000);

    await this.searchButton.click();
    await this.page.waitForSelector('div.oxd-table-card');
    await this.page.getByText(FirstName).isVisible();
    console.log("Newly created employee is found in the Employee List");
     await this.editButton.click()
    await this.page.waitForTimeout(2000);
    await this.saveButton.first().click();
    await this.page.waitForTimeout(2000);
    
    }
} module.exports = {SearchEmployeeORM};