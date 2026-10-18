import {test, expect} from '../src/fixtures/pageFixtures'
import { csvHelper } from '../utils/csvHelper.js';




test.beforeEach('launch the login page and login', async ({loginPage})=>{
    await loginPage.gotoLoginPage(`/opencart/index.php?route=account/login`);
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);

})


const productData = csvHelper.readCSV('src/dataCSV/productData.csv');

for ( const row of productData) {
test (`verify search product count ${row.product}- ${row.productName}`, async({homePage, searchresultPage})=>{
    
    await homePage.searchProduct(row.product);
    expect(await searchresultPage.getProductCounts()).toBe(Number(row.productCount));
})

test (`verify user is land on the product page ${row.product}- ${row.productName}`, async({homePage, searchresultPage, page})=>{
    
    await homePage.searchProduct(row.product);
    await searchresultPage.selectProduct(row.productName);
    expect(await page.title()).toBe(row.productName);
})

}
