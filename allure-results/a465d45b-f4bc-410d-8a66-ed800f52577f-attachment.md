# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CustomerLoginInvalid.spec.ts >> Customer Login with invalid Credentials @master
- Location: tests\CustomerLoginInvalid.spec.ts:18:1

# Error details

```
Error: invalidLoginData credentials are not defined
```

# Test source

```ts
  1  | import { ne } from '@faker-js/faker';
  2  | import {test,expect} from '../fixtures/PageFixtures';
  3  | import {DataProvider} from '../utils/DataReader';
  4  | import path from 'path';
  5  | 
  6  | const loginData=DataProvider.readJson(path.join(process.cwd(),'testdata','opencart_logindata.json')) as 
  7  |         Array<{
  8  |                 testName: string;
  9  |                 email: string;
  10 |                 password: string;
  11 |                 expected: string
  12 |              }>;
  13 | 
  14 |              const invalidLoginData=loginData.find((row)=>{row.testName==='Invalid login' && 
  15 |                 row.expected==='failure'})
  16 | 
  17 |                 
  18 | test('Customer Login with invalid Credentials @master',async({homePage,loginPage})=>{
  19 | 
  20 |     await test.step('1) Open Login Page',async()=>{
  21 |         await homePage.clickMyAccount();
  22 |         await homePage.clickLogin();
  23 |     })
  24 |     await test.step('2) Login using valid credentials',async()=>{
  25 |         
  26 |         if(!invalidLoginData)
  27 |                 {
> 28 |                     throw new Error('invalidLoginData credentials are not defined')
     |                           ^ Error: invalidLoginData credentials are not defined
  29 |                 }
  30 |         
  31 |         await loginPage.login(invalidLoginData.email,invalidLoginData.password);
  32 | 
  33 |     })
  34 | 
  35 | })
```