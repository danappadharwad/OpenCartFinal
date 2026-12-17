import {test, expect} from '../fixtures/PageFixtures';
import {RandomDataUtil} from '../utils/dataGenerator';

test('Customer Registration @master',async({homePage,registerPage})=>{

    await test.step('1) Open Registration Page',async()=>{
        await homePage.clickMyAccount();
        await homePage.clickRegister();
    })

    await test.step('2) Complete and Submit Registration page',async()=>{
        const pass=RandomDataUtil.getPassword();

        await registerPage.customerDetails(RandomDataUtil.getFirstName(),
                RandomDataUtil.getLastName(),RandomDataUtil.getEmail(),
                RandomDataUtil.getPhoneNumber(),pass,pass);
    })

})