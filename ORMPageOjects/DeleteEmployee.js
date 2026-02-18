class DeleteAnEmployeePage{
    constructor(page){
        this.page = page;
        this.employeeList = page.getByText('Employee List');
        this.searchID = page.locator('.oxd-input').last();
        this.searchButton = page.getByRole('button',{name: 'Search'});
        this.deleteButton = page.locator('.oxd-icon.bi-trash');
        this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });   
    }

    async deleteEmployee(FirstName, EmployeeID){
        // Delete Employee – Remove an employee record from the system and confirm the deletion.
        await this.employeeList.click();
    await this.searchID .fill(EmployeeID);
    //await page.waitForTimeout(1000);
    await this.searchButton.click();
    await this.page.waitForSelector('.oxd-icon.bi-trash');
    await this.page.waitForTimeout(2000);
    await this.deleteButton.click();
    await this.confirmDeleteButton.click();
    await this.page.waitForSelector('.oxd-text--h5');  
    await this.page.locator('.oxd-text--h5').isVisible();
    console.log("Employee record deleted successfully");
    }
} module.exports = {DeleteAnEmployeePage};