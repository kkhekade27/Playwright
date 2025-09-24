// import { test, expect } from '@playwright/test';
// import { LandingPage } from '../pages/LandingPage.ts';

// test('Click on Login Button', async ({ page }) => {
//   const landingpage = new LandingPage(page);
//   await page.waitForLoadState('domcontentloaded'); 

//   await page.goto('https://demowebshop.tricentis.com/login');  
//   await landingpage.clickonLoginButton();
//   await expect(page.getByText("Log out")).toBeVisible(); 

// });

import { test , expect } from '@playwright/test';
import { landingPage } from '../pages/LandingPage.ts';

 test("Valid user Login", async ({page}) => {

 const Page = new landingPage(page);

await Page.gotoLoginPage();
await Page.login("kkhekade@gmail.com", "Komal@1994");
expect(Page.LoggedIn)

 //await expect(page.locator("a[href='/logout']")).toBeVisible();
});