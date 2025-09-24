import {Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class ProductPage extends BasePage {

    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly addTocartButton: Locator;

}

constructor (page:page) {
    super(page);
    this.searchBox = page.locator()