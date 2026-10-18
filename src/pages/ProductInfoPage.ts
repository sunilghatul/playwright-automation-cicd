import {Locator, Page} from '@playwright/test'
import {BasePage } from './BasePage'



export class ProductInfo extends BasePage {


    private readonly searchBox : Locator;
    private readonly searchIcon : Locator;
    private readonly resultImages : Locator;
    private readonly product : Locator ;
    private readonly headers : Locator;
    private readonly prodData : Locator;
    private readonly productHeader : Locator;
    private readonly productPricing : Locator;
    private map : Map <string, string>
    constructor (page : Page) {

        super(page)
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.searchIcon = page.locator(`.fa.fa-search`);
        this.resultImages = page.locator('div.product-layout');
        this.product = page.getByRole('link', { name: 'MacBook Pro' });
        this.headers = page.locator('xpath=//div[@class="product-thumb"]//div[@class="caption"]/h4/a');
        this.prodData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li');
        this.productPricing = page.locator('div#content ul.list-unstyled:nth-of-type(2) li');
        this.productHeader = page.locator ('h1');
        
        this.map = new Map<string, string>
        

    }


    async getProducts (productName : string) : Promise <string []>
    {
       await this.searchBox.fill(productName);
       await this.searchIcon.click();
       const totalImages =  await this.resultImages.count();
       console.log('Total result Images are ' , totalImages);
       const productNames = await this.headers.allInnerTexts()
       console.log(productNames);
       return  productNames;
    }


    async getProductHeader () : Promise <string>
    {
        return await this.productHeader.innerText();
    }

    async getProductMetaData () : Promise<Map<string, string>>
    {
        await this.page.waitForTimeout(5000);
       
       await this.page.getByRole('link', { name: 'MacBook Pro' }).first().click();
       let metaData = await this.prodData.allInnerTexts();

       for (let data of metaData )
       {
           let meta = data.split(':');
           let metakey = meta [0].trim();
           let metaValue = meta [1].trim();
           this.map.set(metakey,metaValue);
       } 
       return this.map
    }

    async getProductPricing () : Promise<Map<string, string>>
    {
       let pricingData = await this.productPricing.allInnerTexts();
       for (let price of pricingData){
        let prc = price.split(':');
        let priceKey = prc[0].trim();
        let priceValue = prc[1].trim();
        this.map.set(priceKey, priceValue);
       }

       return this.map;
    }


}