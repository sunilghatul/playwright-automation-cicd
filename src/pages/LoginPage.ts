import {Page, Locator} from '@playwright/test'
import { Elementutil } from '../../utils/Elementutils'
import { BasePage } from './BasePage'

export class LoginPage extends BasePage {
    // Page locators/objects/OR

   
    private readonly eleUtil ;
    private readonly emailId : Locator;
    private readonly password : Locator;
    private readonly loginBtn : Locator;
    private readonly warningMsg : Locator;

    constructor (page: Page)
    {
        super(page);
        this.eleUtil = new Elementutil(page)
        this.emailId=page.getByLabel('E-Mail Address');
        this.password=page.locator('#input-password');
        this.loginBtn=page.locator(`//input[@type='submit']`);
        this.warningMsg = page.locator('.alert.alert-danger.alert-dismissible');

    }

    // Page actions/method
    async gotoLoginPage (url :string) : Promise<void>{

        await this.page.goto(url);
    }

    // valid login
    async doLogin (username : string, password:string) 
    {
        await this.emailId.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
        const pageTitle = await this.page.title();
        console.log('Accoun login Page title is : ' + pageTitle);
        console.log(`user credentials are ${username} and ${password}`)
        return pageTitle;
    }

    // try login with invalid credentials and check wwarning message
    async getInvalidLoginMsg ()  {;
        const warningMesg = await this.eleUtil.getText(this.warningMsg);
        console.log('warning message is : ' + warningMesg);
        return warningMesg;

    }
}