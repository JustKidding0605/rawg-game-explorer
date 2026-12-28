import { expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class HomePage extends HelperBase {

    @step
    async open() {
        await this.page.goto('/')
    }

    @step
    async homePageLoaded() {
        await expect(this.page).toHaveTitle(/RAWG Game Explorer/)
        await expect(this.page.getByRole('heading', { name: 'Find your next favorite game' })).toBeVisible()
        await expect(this.page.getByPlaceholder('Search games...')).toBeVisible()
        await expect(this.page.getByRole('heading', { name: 'Popular right now' })).toBeVisible()
        for (const genre of ['Action', 'RPG', 'Strategy', 'Indie']) {
            await expect(this.page.getByRole('button', { name: genre, exact: true })).toBeVisible()
        }
    }

    @step
    async verifyHidden() {
        await expect(this.page.getByRole('heading', { name: 'Find your next favorite game' })).toBeHidden()
        await expect(this.page.getByRole('heading', { name: 'Popular right now' })).toBeHidden()
    }

    @step
    async verifyPopularGamesShown(count = 12) {
        await expect(this.popularGames()).toHaveCount(count)
        await expect(this.page.getByText('Loading...')).toBeHidden()
        await expect(this.page.locator('#error')).toBeHidden()
    }

    @step
    async verifyEveryCardHasDetails() {
        for (const card of await this.popularGames().all()) {
            await expect(card.getByRole('img')).toBeVisible()
            await expect(card.getByRole('heading')).not.toBeEmpty()
            await expect(card.getByText(/^Released:/)).toBeVisible()
            await expect(card.getByText(/^Rating:/)).toBeVisible()
        }
    }

    @step
    async verifyPopularGame(index: number, game: { name: string, released: string, rating: number }) {
        const card = this.popularGames().nth(index)
        await expect(card.getByRole('heading')).toHaveText(game.name)
        await expect(card).toContainText(`Released: ${game.released}`)
        await expect(card).toContainText(`Rating: ${game.rating}`)
    }

    @step
    async verifyError(message: string) {
        await expect(this.page.locator('#error')).toHaveText(message)
        await expect(this.page.getByText('Loading...')).toBeHidden()
        await expect(this.popularGames()).toHaveCount(0)
    }

    // Clicks a popular game's card and returns the game's name, so the test can check the detail view shows it.
    @step
    async openPopularGame(index: number) {
        const card = this.popularGames().nth(index)
        const name = await card.getByRole('heading').innerText()
        await card.click()
        return name
    }

    @step
    async browseGenre(label: string) {
        await this.page.getByRole('button', { name: label, exact: true }).click()
    }

    // The cards in the "Popular right now" grid. Most methods above need it, so it lives in one place.
    private popularGames() {
        return this.page.locator('#popular-games > div')
    }
}
