import fs from 'fs';
import path from 'path';
import { expect, test } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

[
{Username: 'standard_user',
 Password: 'secret_sauce',
 expectedurl:'https://www.saucedemo.com/inventory.html'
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

 test(`Login with Different users${Username}, ${Password}, ${expectedurl}`, async ({ page }) => {
 await page.goto('https://www.saucedemo.com/');
 await page.getByRole('textbox', { name: 'Username' }).fill(Username);
 await page.getByRole('textbox', { name: 'Password' }).fill(Password);
 await page.getByRole('button', { name: 'Login' }).click();
 await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
 });
});
