import { expect, Page } from '@playwright/test';
import { NavigationPage } from '../page-objects/navigation-page';
import { HomePage } from './home-page';

export class PageManager {
    readonly navigateTo: NavigationPage
    readonly homePage: HomePage

    constructor(page: Page) {
        this.navigateTo = new NavigationPage(page)
        this.homePage = new HomePage(page)
    }
}