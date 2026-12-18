import { Locator, Page, expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class ResultsPage extends HelperBase {

    readonly title: Locator
    readonly games: Locator

    constructor(page: Page) {
        super(page)
        this.title = page.locator('#results-title')
        this.games = page.locator('#results > div')
    }

    @step
    async verifyGenreResults(label: string) {
        await expect(this.title).toHaveText(`Popular ${label} games`)
        await expect(this.games.first()).toBeVisible()
    }
}
