import { expect, test } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';

test.beforeEach(async ({page}) => {
    await page.goto('http://127.0.0.1:8000/')
})

test('Home Page', async({page})  => {
    const pom = new HomePage(page)
    await pom.HomePageLoaded()
})