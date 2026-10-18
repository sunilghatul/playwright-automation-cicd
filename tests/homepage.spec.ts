import {test, expect} from '@playwright/test'
import { LoginPage } from '../src/pages/LoginPage'
import { HomePage } from '../src/pages/HomePage'

let loginPage : LoginPage;
let homePage : HomePage;

test.beforeEach('launch the login page', async ({page})=>{

    loginPage = new LoginPage (page);
    await loginPage.gotoLoginPage('/opencart/index.php?route=account/login');
    await loginPage.doLogin('sunilg@gmail.com', 'sg@123');
    homePage = new HomePage(page);

})

test ('check if homepagetitle is available', async ()=>{

    const homePageTitle = await homePage.getHomepageTitle();
    console.log(`homepage title is ${homePageTitle}`);
    expect(homePageTitle).toBe('My Account');
})

test ('check if logoutLink is available', async ()=>{

    expect(homePage.isLogoutLinkPresent()).toBeTruthy();
})

test.skip ('extract all the headers', async ()=>{

    let allheaders = await homePage.getAllHeader();
    console.log(' All headers are in below array ' + allheaders)
    console.log(allheaders.length)
})