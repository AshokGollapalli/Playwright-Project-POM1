class LoginPage{

constructor(page)
{
this.page = page;
this.username =page.locator("#userEmail");
this.password = page.locator("#userPassword");
this.signinButton = this.page.locator("#login");
this.waitForDashboard = page.locator(".card-body");
}


async validLogin(username, passWord){

await this.username.fill(username);
await this.password.fill(passWord);
await this.signinButton.click();
await this.waitForDashboard.first().waitFor();

}

async goto(url){

    await this.page.goto(url);

}


}
module.exports = {LoginPage};