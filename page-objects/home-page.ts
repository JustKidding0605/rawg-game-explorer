import { Page, expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class HomePage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }

    async HomePageLoaded() {
        // const header = await this.page.getByRole('link', { name: 'RAWG Game Explorer' });
        await expect(this.page).toHaveTitle(/RAWG Game Explorer/)
    }
}