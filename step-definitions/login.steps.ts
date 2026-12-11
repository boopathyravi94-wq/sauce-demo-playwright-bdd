import { Given, When, Then } from '@cucumber/cucumber';
import { CustomBrowser } from '../support/customBrowser';
import{ LoginPage } from "../pages/loginPage";

Given('user login the sauce page', async function (this:CustomBrowser   ) {
   await this.page.goto('https://www.saucedemo.com/')
});

When('user enters the username {string}', async function (this:CustomBrowser,username:string) {
    const loginpage= new LoginPage(this.page)
    await loginpage.enterUsername(username)
});

When('user enters the password {string}', async function (this:CustomBrowser,password:string) {
    const loginpage = new LoginPage(this.page);
    await loginpage.enterPassword(password);
});

When('user clicks login button', async function () {
    console.log('Login');
});

Then('validate the homepage', async function () {
    console.log('Enters homepage');
});

When('Enter the user {string}',async function (user) {
  console.log(user)
});

When('Enter the pass {string}',async function (pass) {
    console.log(pass)
});

When('Click the login button',  function () {
  console.log("login button")
});

When('I have provided the account details', function (dataTable) {
  const data = dataTable.raw();
  console.log(data)
});

When('I have provided the account details rows', async function (dataTable) {
    const data = dataTable.rows();
    console.log(data)
});

When('I have provided the account details hashes', async function (dataTable) {
 const data = dataTable.hashes();
 console.log(data)
});

When('EmpId have provided the account details rowshashes', async function (dataTable) {
  const data = dataTable.rowsHash()
  console.log(data)
  console.log(data.EmployeeName)
  console.log(data.Boopathy)
});

