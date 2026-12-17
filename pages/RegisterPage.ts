import {Page, Locator} from "@playwright/test";

export class RegisterPage{
    private readonly page:Page;
    private readonly firstName:Locator;
    private readonly lastName:Locator;
    private readonly email:Locator;
    private readonly telephone:Locator;
    private readonly password:Locator;
    private readonly cnfPassword:Locator;
    private readonly newsLetter:Locator;
    private readonly privacyPolicy:Locator;
    private readonly registerContinueButton:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.firstName=page.locator('[name="firstname"]');
        this.lastName=page.locator('[name="lastname"]');
        this.email=page.locator('[name="email"]')
        this.telephone=page.locator('[name="telephone"]')
        this.password=page.locator('[name="password"]')
        this.cnfPassword=page.locator('[name="confirm"]');
        this.newsLetter=page.locator('[name="newsletter"]')
        this.privacyPolicy=page.locator('[name="agree"]')
        this.registerContinueButton=page.locator('[type="submit"]')
    }

    async customerDetails(fName:string,lName:string,userEmail:string,userTele:string,pass:string,cnfPass:string)
    {
        await this.firstName.fill(fName);
        await this.lastName.fill(lName);
        await this.email.fill(userEmail);
        await this.telephone.fill(userTele);
        await this.password.fill(pass);
        await this.cnfPassword.fill(cnfPass);
        await this.newsLetter.last().click();
        await this.privacyPolicy.click();
        await this.registerContinueButton.click();
    }
}