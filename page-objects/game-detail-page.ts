import { Locator, Page, expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class GameDetailPage extends HelperBase {

    readonly name: Locator
    readonly backButton: Locator

    constructor(page: Page) {
        super(page)
        this.name = page.locator('#detail h2')
        this.backButton = page.getByRole('button', { name: 'Back' })
    }

    @step
    async verifyShowing(gameName: string) {
        await expect(this.name).toHaveText(gameName)
        await expect(this.page.getByText(/^Platforms:/)).toBeVisible()
        await expect(this.page.getByText(/^Genres:/)).toBeVisible()
        await expect(this.backButton).toBeVisible()
    }

    @step
    async goBack() {
        await this.backButton.click()
    }
}
