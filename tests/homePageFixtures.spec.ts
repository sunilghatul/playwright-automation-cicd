import {test, expect} from '../src/fixtures/pageFixtures'




test.beforeEach('launch the login page', async ({loginPage})=>{

    await loginPage.gotoLoginPage('/opencart/index.php?route=account/login');
    await loginPage.doLogin('sunilg@gmail.com', 'sg@123');

})

test ('check if homepagetitle is available', async ({homePage})=>{

    const homePageTitle = await homePage.getHomepageTitle();
    console.log(`homepage title is ${homePageTitle}`);
    expect(homePageTitle).toBe('My Account');
})

test ('check if logoutLink is available', async ({ homePage})=>{

    expect(homePage.isLogoutLinkPresent()).toBeTruthy();
})

test.skip ('extract all the headers', async ({homePage})=>{


    let allheaders = await homePage.getAllHeader();
    console.log(' All headers are in below array ' + allheaders)
    console.log(allheaders.length)
})