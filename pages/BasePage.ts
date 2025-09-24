import {Locator, Page, expect } from '@playwright/test';

export class BasePage {
 readonly page: Page;

constructor(page: Page) {
this.page = page;
 }

 async gotoHome(){
 await this.page.goto('https://demowebshop.tricentis.com/');
 await expect(this.page).toHaveTitle(/Demo Web Shop/)
 }

 async waitForUrl (url: string) {
    await expect(this.page).toHaveURL(new RegExp(url));
 }
}