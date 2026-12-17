# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CustomerLoginInvalid.spec.ts >> Customer Login with invalid Credentials @master
- Location: tests\CustomerLoginInvalid.spec.ts:6:1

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
  6  | test('Customer Login with invalid Credentials @master',async({homePage,loginPage})=>{
  7  | 
  8  |     await test.step('1) Open Login Page',async()=>{
  9  |         await homePage.clickMyAccount();
  10 |         await homePage.clickLogin();
  11 |     })
  12 |     await test.step('2) Login using valid credentials',async()=>{
  13 |         
  14 |         const loginData=DataProvider.readJson(path.join(process.cwd(),'testdata','opencart_logindata.json')) as 
  15 |         Array<{
  16 |                 testName: string;
  17 |                 email: string;
  18 |                 password: string;
  19 |                 expected: string
  20 |              }>;
  21 | 
  22 |              const invalidLoginData=loginData.find((row)=>{row.testName==='Invalid login' && 
  23 |                 row.expected==='failure'})
  24 | 
  25 |                 if(!invalidLoginData)
  26 |                 {
> 27 |                     throw new Error('invalidLoginData credentials are not defined')
     |                           ^ Error: invalidLoginData credentials are not defined
  28 |                 }
  29 |         await loginPage.login(invalidLoginData.email,invalidLoginData.password);
  30 | 
  31 |     })
  32 | 
  33 | })
```