import { Page } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class NavigationPage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }

    @step
    async goHome() {
        await this.page.getByRole('link', { name: 'RAWG Game Explorer' }).click()
    }
}
