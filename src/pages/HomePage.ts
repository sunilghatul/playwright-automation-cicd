import { Page, Locator } from "@playwright/test";
import { BasePage } from './BasePage';
import { Elementutil } from '../../utils/Elementutils'

export class HomePage extends BasePage{


    private readonly eleUtil ;
    private readonly logoutLink : Locator;
    private readonly header : Locator;
    private readonly searchPlaceholder : Locator;
    private readonly searchIcon : Locator;

    constructor (page : Page)
    {
        super(page)
         this.eleUtil = new Elementutil(page);
        this.logoutLink =  page.getByRole('link', { name: 'Logout' }).first();
        this.header = page.getByRole('heading', { level: 2 });
        this.searchPlaceholder = page.getByRole('textbox', { name: 'Search' });
        this.searchIcon = page.locator(`.fa.fa-search`);;
    }

    async getHomepageTitle () : Promise<string>
    {
         return await this.page.title();
    }

    async isLogoutLinkPresent () : Promise<boolean>
    {
         return await this.eleUtil.isVisible(this.logoutLink);
    }

    async getAllHeader () : Promise<string []>
    {
         return await this.eleUtil.getAllInnerText(this.header);
    }

    async searchProduct (product : string) : Promise <void>{

     await this.eleUtil.fill(this.searchPlaceholder, product);
     await this.eleUtil.click(this.searchIcon);
}    
}