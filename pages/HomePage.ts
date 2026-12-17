import {Locator,Page} from "@playwright/test";

export class HomePage{
    private readonly page:Page;
    private readonly myAccount:Locator;
    private readonly register:Locator;
    private readonly login:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.myAccount=page.locator('#top-links').getByRole('link',{name:'My Account'});
        this.register=page.getByRole('link',{name:'Register'});
        this.login=page.getByRole('link',{name:'Login'});
    }
   async clickMyAccount()
    {
        await this.myAccount.click();
    }
     async clickRegister()
    {    
        await this.register.click();
    }
     async clickLogin()
    {
        await this.login.click();
    }

}