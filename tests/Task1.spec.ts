// const{ test, expect } = require ('@playwright/test')

import { test, expect } from '@playwright/test';
//import { only } from 'node:test';

  test('TC01', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Books' }).first().click();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.locator('body')).toContainText('Computing and Internet');
  await expect(page.locator('body')).toContainText('10.00');
  await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
  await expect(page.getByRole('link', { name: 'Computing and Internet' })).toBeVisible();
  await expect(page.locator('body')).toContainText('Computing and Internet');
  await expect(page.locator('body')).toContainText('10.00');
  await page.getByRole('link', { name: 'Books' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
  await expect(page.locator('body')).toContainText('Fiction');
  await expect(page.locator('body')).toContainText('24.00');
  await page.getByRole('link', { name: 'Shopping cart (2)' }).click();
  await expect(page.locator('body')).toContainText('Fiction');
  await expect(page.locator('body')).toContainText('24.00');
})

  test('TC02', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
//await page.pause();
  await page.getByRole('link', { name: 'Computers' }).first().click();
  await page.getByRole('heading', { name: 'Desktops' }).getByRole('link').click();
  await page.getByRole('link', { name: 'Books' }).first().click();
})