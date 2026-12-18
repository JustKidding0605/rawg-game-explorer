import { expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class ResultsPage extends HelperBase {

    // Checks the results after clicking a genre button: the heading, the cards, and that the search form matches.
    @step
    async verifyGenreResults(genre: { label: string, value: string }) {
        await expect(this.page.locator('#results-title')).toHaveText(`Popular ${genre.label} games`)
        await expect(this.page.locator('#results > div').first()).toBeVisible()
        await expect(this.page.locator('#genre-select')).toHaveValue(genre.value)
        await expect(this.page.getByPlaceholder('Search games...')).toHaveValue('')
    }
}
