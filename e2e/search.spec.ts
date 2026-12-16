import { expect, test } from '@playwright/test';


test.beforeEach(async ({page}) => {
    await page.goto('http://127.0.0.1:8000/')
})

test('Search for a game', async({page})  => {
    
})