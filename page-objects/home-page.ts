import { Locator, Page, expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class HomePage extends HelperBase {

    readonly banner: Locator
    readonly popularHeading: Locator
    readonly searchBox: Locator
    readonly genreSelect: Locator
    readonly popularGames: Locator
    readonly popularGameNames: Locator
    readonly loader: Locator
    readonly errorMessage: Locator

    constructor(page: Page) {
        super(page)
        this.banner = page.getByRole('heading', { name: 'Find your next favorite game' })
        this.popularHeading = page.getByRole('heading', { name: 'Popular right now' })
        this.searchBox = page.getByPlaceholder('Search games...')
        this.genreSelect = page.locator('#genre-select')
        this.popularGames = page.locator('#popular-games > div')
        this.popularGameNames = this.popularGames.getByRole('heading')
        this.loader = page.getByText('Loading...')
        this.errorMessage = page.locator('#error')
    }

    genreButton(label: string) {
        return this.page.getByRole('button', { name: label, exact: true })
    }

    @step
    async open() {
        await this.page.goto('/')
    }

    @step
    async verifyLoaded() {
        await expect(this.page).toHaveTitle(/RAWG Game Explorer/)
        await expect(this.banner).toBeVisible()
        await expect(this.searchBox).toBeVisible()
        await expect(this.popularHeading).toBeVisible()
        for (const label of ['Action', 'RPG', 'Strategy', 'Indie']) {
            await expect(this.genreButton(label)).toBeVisible()
        }
    }

    @step
    async verifyPopularGamesShown(count = 12) {
        await expect(this.popularGames).toHaveCount(count)
        await expect(this.loader).toBeHidden()
        await expect(this.errorMessage).toBeHidden()
    }

    @step
    async verifyEveryCardHasDetails() {
        for (const card of await this.popularGames.all()) {
            await expect(card.getByRole('img')).toBeVisible()
            await expect(card.getByRole('heading')).not.toBeEmpty()
            await expect(card.getByText(/^Released:/)).toBeVisible()
            await expect(card.getByText(/^Rating:/)).toBeVisible()
        }
    }

    @step
    async verifyError(message: string) {
        await expect(this.errorMessage).toHaveText(message)
        await expect(this.loader).toBeHidden()
        await expect(this.popularGames).toHaveCount(0)
    }

    // Clicks a popular game's card and returns the game's name, so the test can check the detail view shows it.
    @step
    async openPopularGame(index: number) {
        const card = this.popularGames.nth(index)
        const name = await card.getByRole('heading').innerText()
        await card.click()
        return name
    }

    @step
    async browseGenre(label: string) {
        await this.genreButton(label).click()
    }
}
