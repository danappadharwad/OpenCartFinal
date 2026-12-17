import { test as base} from '@playwright/test';
import dotenv from 'dotenv';
import {HomePage} from '../pages/HomePage';
import {RegisterPage} from '../pages/RegisterPage';
import {LoginPage} from '../pages/LoginPage';

dotenv.config();

type PageFixtures={homePage:HomePage,registerPage:RegisterPage,loginPage:LoginPage};

export const test=base.extend<PageFixtures>({
    homePage:async({page},use)=>{

        const appUrl=process.env.WEB_APP_URL;
        if(!appUrl)
        {
            throw new Error('WEB_APP_URL is not defined');
        }
        await page.goto(appUrl);
        await use(new HomePage(page));
    },
    registerPage:async({page},use)=>{
        await use(new RegisterPage(page));
    },
    loginPage:async({page},use)=>{
        await use(new LoginPage(page));
    }
});

test.afterEach(async({page,context})=>{

    if(!page.isClosed())
    {
        await page.close();
    }
    
    await context.close();

})
export{expect} from '@playwright/test';
