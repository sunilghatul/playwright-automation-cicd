import {test, expect} from '../src/fixtures/pageFixtures'
import { LoginPage } from '../src/pages/LoginPage.js';
import {csvHelper} from '../utils/csvHelper.js'
import { excelHelper} from '../utils/excelHelper.js'
import { jsonHelper } from '../utils/jsonHelper.js'



test.beforeEach('launch the login page', async ({loginPage})=>{
    await loginPage.gotoLoginPage(`/opencart/index.php?route=account/login`);

})

test ('login with valid credentials', async({loginPage})=>{
    
    const actualTitle  = await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
    expect (actualTitle).toBe('My Account');
})

test ('login with Invalid credentials', async({loginPage})=>{


    const warningMsg = await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
    const errMesg = await loginPage.getInvalidLoginMsg();
    expect(errMesg).toContain(' Warning: No match for E-Mail Address and/or Password.');

})

test ('check user is able to login or not', async({loginPage, homePage})=>{

   await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
   const hompageTitle = await homePage.getHomepageTitle();
   expect (hompageTitle).toBe('My Account');
})

// testData with pageFixtures is not a good combination
test ('login with Invalid credentials data', async({loginPage, testData})=>{


   for (let row of testData){
      
    await loginPage.doLogin(row.username, row.password)
    expect(await loginPage.getInvalidLoginMsg()).toBeTruthy();

   }

})

//without fixtures and in parallal mode
let testData = csvHelper.readCSV('src/dataCSV/loginData.csv');

for ( let row of testData)
{
    test (`check with invalid credentials with csv ${row.username}`, async ({loginPage}) =>{

        await loginPage.doLogin(row.username, row.password)
        expect(await loginPage.getInvalidLoginMsg()).toBeTruthy();
    });
}

let loginTestData = excelHelper.readExcel('src/dataCSV/loginCreds.xlsx', 'Sheet1');

for ( let row of loginTestData)
{
    test (`check with invalid credentials with excel ${row.username}`, async ({loginPage}) =>{

        await loginPage.doLogin(row.username, row.password)
        expect(await loginPage.getInvalidLoginMsg()).toBeTruthy();
    });
}

let loginJsonData =  jsonHelper.readJson('src/dataCSV/loginJsonData.json');

for(let row of loginJsonData) {

    test(`check login with json data credentials ${row.username}`, async({loginPage}) =>{
       
        await loginPage.doLogin(row.username, row.password)
        expect(await loginPage.getInvalidLoginMsg()).toBeTruthy();

    });

}


