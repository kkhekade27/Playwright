import {Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class LoginPage extends BasePage {
 readonly loginLink : Locator;
 readonly email: Locator;
 readonly password: Locator;
 readonly loginButton: Locator;
 readonly logout: Locator;
 readonly loggedInUser: Locator;
}

 constructor(page: Page) {
    super(page);
    this.loginLink = page.locator('.ico-login');
    this.email = page.locator("#Email");
    this.password = page.locator("#Password");
    this.loginButton = page.locator('input[value="Log in"]');
    this.logoutLink = page.locator('.ico-logout');
    this.loggedInUser = page.locator('.ico-logout');
 }
 async gotoLoginPage() {
 await this.gotoHome();
 await this.loginLink.click();
 await expect(this.email).toBeVisible();

 }
async login(email: string , password : string) {
 await this.email.fill(email);
 await this.password.fill(password);
 await this.loginButton.click();
 await expect(this.logoutLink).toBeVisible();
}
async getLoggedinUser():promise <string| Null> {
 return await this.loggedInUser.textcontent();
}


