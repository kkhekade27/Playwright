import fs from 'fs';
import path from 'path';
import { expect, test } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';


interface CsvRecord{
 Username: string;
 Password: string;
 TestResult: string;
}


const records = parse(fs.readFileSync(path.join(__dirname,'../TestData/datafile.csv')), {
 columns: true,
 skip_empty_lines: true
}) as CsvRecord[];


for (const record of records){
 test(`Test users Login for SauceLab, ${record.Username},${record.Password}`, async ({page}) => {

 await page.goto('https://www.saucedemo.com/');
 await page.getByRole('textbox', { name: 'Username' }).fill(record.Username);
 await page.getByRole('textbox', { name: 'Password' }).fill(record.Password);
 await page.getByRole('button', { name: 'Login' }).click();


 try {
 if (record.Username === 'locked_out_user') {
 // For locked out user, verify error message and URL
 await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Sorry, this user has been locked out');
 await expect(page).toHaveURL('https://www.saucedemo.com/');
 record.TestResult = 'Pass'; // Pass if we got the expected error
 } else {
 // For other users, verify successful login
 await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
 await expect(page.locator('.title')).toContainText('Products'); // Additional verification
 record.TestResult = 'Pass';
 }  
} catch (error) {
 record.TestResult = 'Fail';
 throw error;
 } finally {
 // Write test results back to CSV
 const csvData = parse(fs.readFileSync(path.join(__dirname, '../TestData/datafile.csv')), {
 columns: true,
 skip_empty_lines: true
 }) as CsvRecord[];

 // Update the result for the current record
 const updatedRecords = csvData.map(csvRecord =>
 csvRecord.Username === record.Username ? { ...csvRecord, TestResult: record.TestResult } : csvRecord
 );

 // Convert back to CSV and write to file
 const updatedCsv = stringify(updatedRecords, { header: true });
 fs.writeFileSync(path.join(__dirname, '../TestData/datafile.csv'), updatedCsv);
 }
 });

}