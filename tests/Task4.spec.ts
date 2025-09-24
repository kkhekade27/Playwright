import fs from 'fs';
import path from 'path';
import { expect, test } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import { faker } from '@faker-js/faker';

//Parameterized Login test using Array

[
{Username: 'standard_user',
Password: 'secret_sauce',
expectedurl:'https://www.saucedemo.com/inventory.html'
},
{Username:'locked_out_user',
Password: 'secret_sauce',
expectedurl:'https://www.saucedemo.com/'
}, 
{Username:'problem_user',
Password: 'secret_sauce', 
expectedurl:'https://www.saucedemo.com/inventory.html'
},
{Username:'performance_glitch_user',
Password: 'secret_sauce', 
expectedurl:'https://www.saucedemo.com/inventory.html'
},
{Username:'error_user',
Password: 'secret_sauce',
expectedurl:'https://www.saucedemo.com/inventory.html'
},
{Username:'visual_user',
Password: 'secret_sauce',
expectedurl:'https://www.saucedemo.com/inventory.html'
}
].forEach(({ Username, Password, expectedurl }) => {

 test(`TC01 ${Username}, ${Password}, ${expectedurl}`, async ({ page }) => {
 await page.goto('https://www.saucedemo.com/');
 await page.getByRole('textbox', { name: 'Username' }).fill(Username);
 await page.getByRole('textbox', { name: 'Password' }).fill(Password);
 await page.getByRole('button', { name: 'Login' }).click();
try {
 if (Username === 'locked_out_user') {
 // For locked out user, verify error message and URL
 await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Sorry, this user has been locked out');
 await expect(page).toHaveURL('https://www.saucedemo.com/');

 
 } else {
 // For other users, verify successful login
 await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
 await expect(page.locator('.title')).toContainText('Products'); // Additional verification
 
 } 
} catch (error) {

 throw error;
 } 
 });
});

//Register a users With random data using faker 

test('Test02', async ({ page }) => {
const {faker} = await import('@faker-js/faker');
interface User{
 firstname: string;
 lastname: string;
 email: string;
 password: string;
 registrationDate: string;
 status: string;
}

const firstname = faker.person.firstName();
const lastname = faker.person.lastName();
const email = faker.internet.email();
const password = faker.internet.password({length: 8, prefix: 'Pass@'});

const user: User = {
 firstname,
 lastname,
 email,
 password,
 registrationDate : new Date().toISOString(),
 status :'Pending'
};

await page.goto('https://demowebshop.tricentis.com/');
await page.waitForLoadState('domcontentloaded');
await page.getByRole('link',{name:'Register'}).click();
await page.locator('#gender-female').click();
await page.getByRole('textbox',{name:'First name'}).fill(firstname);
await page.getByRole('textbox',{name:'Last name'}).fill(lastname);
await page.getByRole('textbox',{name:'Email'}).fill(email);
await page.locator('#Password').fill(password);
await page.getByRole('textbox',{name:'Confirm password'}).fill(password);
await page.getByRole('button',{name:'Register'}).click();

await expect(page.locator('.result')).toHaveText('Your registration completed');

user.status = 'Registered';

const jsonPath = path.join(__dirname,'../TestData/users.json');

let users: User[] = [];
if(fs.existsSync(jsonPath)) {
 const filecontent = fs.readFileSync(jsonPath, 'utf8');
 users = JSON.parse(filecontent);

}
 users.push(user);

fs.writeFileSync(jsonPath, JSON.stringify(users, null, 2));

 console.log('New user regsidtered and saved to users.json');

});

// Login tests driven by CSV data file for demowebshop

interface CsvRecord{
 Username: string;
 Password: string;
 TestResult: string;
}


const records = parse(fs.readFileSync(path.join(__dirname,'../TestData/datafile1.csv')), {
 columns: true,
 skip_empty_lines: true
}) as CsvRecord[];


for (const record of records){
 test.only(`TC03, ${record.Username},${record.Password}`, async ({page}) => {

 await page.goto('https://demowebshop.tricentis.com/');
 await page.getByRole('link',{name:'Log in'}).click();
 await page.getByRole('textbox',{name:'Email'}).fill(record.Username);
 await page.getByRole('textbox',{name:'Password'}).fill(record.Password); 
 await page.getByRole('button',{name:'Log in'}).click();


 try {
 if (record.Username === 'abcde@gmail.com') {
 // For locked out user, verify error message and URL
 await expect(page.locator('[class="message-error"]')).toContainText('Login was unsuccessful. Please correct the errors and try again.');
 await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
 record.TestResult = 'Pass'; // Pass if we got the expected error
 } else {
 // For other users, verify successful login
 await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
 await expect(page.getByText("Log out")).toBeVisible();  // Additional verification
 record.TestResult = 'Pass';
 } 
 } catch (error) {
 record.TestResult = 'Fail';
 throw error;
 } finally {
 // Write test results back to CSV
 const csvData = parse(fs.readFileSync(path.join(__dirname, '../TestData/datafile1.csv')), {
 columns: true,
 skip_empty_lines: true
 }) as CsvRecord[];

 // Update the result for the current record
 const updatedRecords = csvData.map(csvRecord =>
 csvRecord.Username === record.Username ? { ...csvRecord, TestResult: record.TestResult } : csvRecord
 );

 // Convert back to CSV and write to file
 const updatedCsv = stringify(updatedRecords, { header: true });
 fs.writeFileSync(path.join(__dirname, '../TestData/datafile1.csv'), updatedCsv);
 }
});

}

// Add multiple items into cart using parameterization for demowebshop

[
{product: 'Computing and Internet',

},
{product:'Fiction',
}, 
{
 product:'Health Book'
}

].forEach(({ product }) => {

 test(`TC01 ${product}`, async ({ page }) => {

 await page.goto('https://demowebshop.tricentis.com/');
 await page.locator('//div[@class="header-menu"]//ul[@class="top-menu"]//a[@href="/books"]').click();
 await expect(page.locator('//a[text()="product"]/ancestor::div[@class="details"]//div[@class="prices"]//span[@class="price actual-price"]')).toBeVisible();
 await page.locator('//a[text()="product"]/ancestor::div[@class="details"]//input[@value="Add to cart"]').click();
 // await expect(page.locator('//a[text()="Fiction"]/ancestor::div[@class="details"]//div[@class="prices"]//span[@class="price actual-price"]')).toBeVisible();
 // await page.locator('//a[text()="Fiction"]/ancestor::div[@class="details"]//input[@value="Add to cart"]').click();
 // await expect(page.locator('//a[text()="Health Book"]/ancestor::div[@class="details"]//div[@class="prices"]//span[@class="price actual-price"]')).toBeVisible();
 // await page.locator('//a[text()="Health Book"]/ancestor::div[@class="details"]//input[@value="Add to cart"]').click();

 await page.locator("//span[text()='Shopping cart']").click(); 

 
 
try {
 if (product === 'Science') {
 
await expect(page.locator("//a[text()='Science']")).toBeHidden();
 } else {
     // For other products, verify successfully added to cart
 await expect(page.locator('//table[@class="cart]//a[text()="product"]')).toBeVisible();
     // await expect(page.locator('//a[text()="Computing and Internet"]/ancestor::div[@class="details"]//div[@class="prices"]//span[@class="price actual-price"]')).toBeVisible();
     // await expect(page.locator('//table[@class="cart"]//a[text()="Ficition"]')).toBeVisible();
     // await expect(page.locator('//a[text()="Fiction"]/ancestor::div[@class="details"]//div[@class="prices"]//span[@class="price actual-price"]')).toBeVisible();
     // await expect(page.locator('//table[@class="cart"]//a[text()="Health Book"]')).toBeVisible();
     // await expect(page.locator('//a[text()="Health Book"]/ancestor::div[@class="details"]//div[@class="prices"]//span[@class="price actual-price"]')).toBeVisible();
 } 
} catch (error) {
 
 throw error;
 } 
 });
});

