import {test as baseTest} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import {HomePage} from '../pages/HomePage'
import {csvHelper} from '../../utils/csvHelper'
import {SearchResultPage} from '../pages/searchResultPage'
import { ProductInfo } from '../pages/ProductInfoPage'

// define type of fixtures
type pageFixtures = {
    loginPage : LoginPage;
    homePage : HomePage;
    testData : Record<string, string>[]
    searchresultPage : SearchResultPage;
    productInfopage : ProductInfo;
}

//extend playwright baseTest
 export let test = baseTest.extend<pageFixtures>({

  loginPage : async ({page}, use)=>{

        let loginPage = new LoginPage(page)
        await use(loginPage);
  },

  homePage :  async ({page}, use)=>{

        let homePage = new HomePage(page)
        await use(homePage);
  },

  testData : async ({}, use)=>{

     let testData = csvHelper.readCSV('src/dataCSV/loginData.CSV');
     await use(testData);
  },

  searchresultPage : async ({page}, use) =>{

      let searchresultPage = new SearchResultPage (page)
      await use (searchresultPage);
  },

  productInfopage : async ({page}, use) =>{

      let productInfopage = new ProductInfo (page)
      await use (productInfopage);
  }

})

export { expect } from '@playwright/test'