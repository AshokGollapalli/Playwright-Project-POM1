

class LoginPage {
    constructor(page){
        this.page = page;
        this.userName = page.getByPlaceholder('Username');
        this.passWord = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button',{type:'submit'});
        this.waitForHomePage = page.waitForSelector('h6.oxd-text');
        
    }


     // Log in to Orange HRM Application
        async validLogin(userNameStr, passWordStr){
        await this.userName.fill(userNameStr);
        await this.passWord.fill(passWordStr);
        await this.loginButton.click();

        // Validate Home Page
        await this.waitForHomePage;
         const TitleHomePage = await this.page.title();
        console.log("Title of Home Page is: "+ TitleHomePage);
       
        }
        

} module.exports = {LoginPage};