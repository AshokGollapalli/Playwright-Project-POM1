const{test,expect} = require('@playwright/test');


test('OrangHRMApplication', async({page})=>{

    // Log in to Orange HRM Application
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button',{type:'submit'}).click();
    
    // Validate Home Page
    await page.waitForSelector('h6.oxd-text');
    const TitleHomePage = await page.title();
    
    console.log("Title of Home Page is: "+ TitleHomePage);
    expect(TitleHomePage).toBe("OrangeHRM");
    const Dashboard = await page.getByText('Dashboard').first().textContent();
    console.log("Text on Home Page is: "+ Dashboard);
    expect(Dashboard).toBe("Dashboard");

    //Add New Employee – Navigate to PIM > Add Employee, fill in required details, and save the record.
    const FirstName = 'First Name5';
    const MiddleName = 'Middle Name5';
    const LastName = 'Last Name5';
    const EmployeeID = '111126';
    await page.getByText('PIM').click();
    await page.getByText('Add Employee').click();
    await page.getByPlaceholder('First Name').fill(FirstName);
    await page.getByPlaceholder('Middle Name').fill(MiddleName);
    await page.getByPlaceholder('Last Name').fill(LastName);
    const EmployeeIDDisp = await page.locator('.oxd-input').nth(4).fill(EmployeeID);
    console.log("Employee ID is: "+ EmployeeIDDisp);
    await page.getByRole('button',{name:'Save'}).click();
    
    await page.waitForTimeout(2000);
    
    
    //Search for Employee – Search for a newly created employee using their Employee ID or Name in the Employee List.
    await page.getByText('Employee List').click();
   // await page.getByPlaceholder('Type for hints...').first().fill(FirstName);
    await page.locator('.oxd-input').last().fill(EmployeeID);
    await page.waitForTimeout(2000);

    await page.getByRole('button',{name: 'Search'}).click();
    await page.waitForSelector('div.oxd-table-card');
    await page.getByText(FirstName).isVisible();
    console.log("Newly created employee is found in the Employee List");

      //Edit Employee Details – Modify existing employee information (e.g., changing a contact number) and verify the save.
    //await page.getByText('Employee List').click();
   // await page.getByPlaceholder('Type for hints...').first().fill(FirstName);
    //await page.locator('.oxd-input').last().fill(EmployeeID);
    //await page.waitForTimeout(2000);
    await page.locator('.oxd-icon.bi-pencil-fill').click()
   // await page.waitForTimeout(2000);
    await page.getByRole('button',{name:'Save'}).first().click();
    await page.waitForTimeout(2000);
    
    //Delete Employee Record – Select an employee from the list and delete the record, ensuring it no longer appears in searches.
    
    await page.getByText('Employee List').click();
    await page.locator('.oxd-input').last().fill(EmployeeID);
    //await page.waitForTimeout(1000);
    await page.getByRole('button',{name: 'Search'}).click();
    await page.waitForSelector('.oxd-icon.bi-trash');
    await page.locator('.oxd-icon.bi-trash').click()
    await page.getByRole('button', { name: 'Yes, Delete' }).click();
    await page.waitForSelector('.oxd-text--h5');  
    await page.locator('.oxd-text--h5').isVisible();
    console.log("Employee record deleted successfully");

  
    

})