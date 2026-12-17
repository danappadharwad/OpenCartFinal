import {test,expect} from '../fixtures/PageFixtures';
import {Helper} from '../utils/helper';

test('Customer Login with valid Credentials @master',async({homePage,loginPage})=>{

    await test.step('1) Open Login Page',async()=>{
        await homePage.clickMyAccount();
        await homePage.clickLogin();
    })
    await test.step('2) Login using valid credentials',async()=>{
        const {email,password}=Helper.getLoginDetails();
        await loginPage.login(email,password);

    })

})