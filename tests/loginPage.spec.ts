import {test, expect} from '@playwright/test'
import { LoginPage } from '../src/pages/LoginPage'

let loginPage: LoginPage;

test.beforeEach('launch the login page', async ({page})=>{

    loginPage = new LoginPage (page);
    await loginPage.gotoLoginPage('/opencart/index.php?route=account/login');

})

test ('login with valid credentials', async()=>{
    
    const actualTitle  = await loginPage.doLogin('sunilg@gmail.com', 'sg@123');
    expect (actualTitle).toBe('My Account');
})

test ('login with Invalid credentials', async()=>{


    const warningMsg = await loginPage.doLogin('sunil12g@gmail.com', 'sg@123');
    const errMesg = await loginPage.getInvalidLoginMsg();
    expect(errMesg).toContain(' Warning: No match for E-Mail Address and/or Password.');

})

test ('check user is able to login or not', async()=>{

   await loginPage.doLogin('sunilg@gmail.com', 'sg@123');
   // expect pending
})

