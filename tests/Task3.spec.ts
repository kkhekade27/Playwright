import { test, expect } from '@playwright/test';

const URL = "https://demowebshop.tricentis.com/";

let SearchData = "Book",
Email = "kkhekade@gmail.com",
Password = "Komal@1994",
Subscribe_Email = "kkhekade@gmail.com";

const Subscribe_Success_Message = "Thank you for signing up! A verification email has been sent. We appreciate your interest.";


test('Task#3', async ({ page }) => {

// 1. Write a test that searches for 'Books' and verifies the results page.

await page.goto('https://demowebshop.tricentis.com/');//Open Application
await page.waitForLoadState('domcontentloaded');

await page.locator('//input[@value="Search store"]').fill('Books'); //Search for Book

//  await page.locator("//input[@value='Search']").click();   //Click on Search button
await page.getByRole('button',{name:'Search'}).click();

await expect(page.locator("//label[text()='Advanced search']")).toBeVisible(); //Verify result page

// 2. Automate login with valid credentials and check that 'Log out' is visible.

//  await page.locator("//a[text()='Log in']").click(); //Click on login Button
await page.getByRole('link',{name:'Log in'}).click();

//  await page.locator("//input[@name='Email']").fill(Email);   // Enter Valid Email
await page.getByRole('textbox',{name:'Email'}).fill(Email); 
// await page.locator("//input[@name='Password']").fill(Password);   // Enter Valid password
await page.getByRole('textbox',{name:'Password'}).fill(Password); 

// await page.locator("//input[@value='Log in']").click();   //Click on Logn Button
await page.getByRole('button',{name:'Log in'}).click();

await expect(page.getByText("Log out")).toBeVisible(); //verify Logout is visible

// 3. Add a product to the cart, then take a screenshot of the cart page.

await page.locator(`//a[text()="14.1-inch Laptop"]/ancestor::div[@class='details']//input[@value="Add to cart"]`).click();

await page.locator("//span[text()='Shopping cart']").click();  //Go to cart

await page.screenshot({ path: 'Cart_Page_screenshot.png' });

await page.screenshot({ path: 'Cart_FullPage_screenshot.png', fullPage: true });

// 4. Use hover to navigate to the 'Electronics > Cell phones' menu and click it.

await page.locator(`//ul[@class='top-menu']//a[contains(text(),"Electronics")]`).hover();

await page.locator(`//ul[@class='top-menu']//a[contains(text(),"Cell phones")]`).hover();
await page.locator(`//ul[@class='top-menu']//a[contains(text(),"Cell phones")]`).click();

// await page.waitForTimeout(5000);

// 5. Subscribe to the newsletter with a new email and verify the confirmation message.

await page.locator("//input[@name='NewsletterEmail']").fill(Subscribe_Email); //Entering Email

// await page.locator("//input[@value='Subscribe']").click(); //Click on subscription
await page.getByRole('button',{name:'Subscribe'}).click();

await expect(page.locator(`//div[text()="${Subscribe_Success_Message}"]`)).toBeVisible(); //Verify Subcription success message

// 6. Capture a screenshot of only the footer element and save it as footer.png.

const footer = await page.locator("//div[@class='footer-menu-wrapper']");

await footer.screenshot({ path: 'footer.png' }); //take footer screenshot
// 7. Perform a visual regression test for the login page.

await page.goto('https://demowebshop.tricentis.com/login', { timeout : 10000 }); //Open Login page
await page.waitForLoadState('domcontentloaded');
await page.screenshot('LoginPage.png');
await page.getByRole('link',{name:'Log out'}).click();
await page.getByRole('link',{name:'Log in'}).click();
await expect(page).toHaveScreenshot('File1.png');
});