import { expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class GameDetailPage extends HelperBase {

    @step
    async verifyShowing(gameName: string) {
        await expect(this.page.locator('#detail h2')).toHaveText(gameName)
        await expect(this.page.getByText(/^Platforms:/)).toBeVisible()
        await expect(this.page.getByText(/^Genres:/)).toBeVisible()
        await expect(this.page.getByRole('button', { name: 'Back' })).toBeVisible()
    }

    @step
    async goBack() {
        await this.page.getByRole('button', { name: 'Back' }).click()
    }
}
