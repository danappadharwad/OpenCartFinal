import { ne } from '@faker-js/faker';
import {test,expect} from '../fixtures/PageFixtures';
import {DataProvider} from '../utils/DataReader';
import path from 'path';

const loginData=DataProvider.readJson(path.join(process.cwd(),'testdata','opencart_logindata.json')) as 
        Array<{
                testName: string;
                email: string;
                password: string;
                expected: string
             }>;

             const invalidLoginData=loginData.find((row)=>row.testName==='Invalid login' && 
                row.expected==='failure')

                
test('Customer Login with invalid Credentials @master',async({homePage,loginPage})=>{

    await test.step('1) Open Login Page',async()=>{
        await homePage.clickMyAccount();
        await homePage.clickLogin();
    })
    await test.step('2) Login using valid credentials',async()=>{
        
        if(!invalidLoginData)
                {
                    throw new Error('invalidLoginData credentials are not defined')
                }
        
        await loginPage.login(invalidLoginData.email,invalidLoginData.password);

    })

})