import { test } from '@playwright/test'
import { PageManager } from '../page-objects/page-manager'
import { HomePage } from '../page-objects/home-page'

// Playwright starts the app server for these tests (see webServer in playwright.config.ts),
// or reuses one you already have running at http://127.0.0.1:8000.
// The "live data" tests also need RAWG_API_KEY set for the server, because they use real RAWG results.
// The other two groups replace the API's answers with page.route(), so they don't depend on RAWG.

const GENRES = [
    { label: 'Action', value: 'action' },
    { label: 'RPG', value: 'rpg' },
    { label: 'Strategy', value: 'strategy' },
    { label: 'Indie', value: 'indie' },
]

test.describe('Home page with live data', () => {
    // On GitHub Actions the key comes from the RAWG_API_KEY repository secret. Skip, rather than fail, until it's added.
    test.skip(!!process.env.CI && !process.env.RAWG_API_KEY, 'Needs the RAWG_API_KEY secret on GitHub Actions')

    let pm: PageManager

    test.beforeEach(async ({ page }) => {
        pm = new PageManager(page)
        await pm.homePage.open()
    })

    test('shows the welcome banner, search form and genre buttons', async () => {
        await pm.homePage.verifyLoaded()
    })

    test('shows 12 popular games when the page opens', async () => {
        await pm.homePage.verifyPopularGamesShown()
        await pm.homePage.verifyEveryCardHasDetails()
    })

    test('opening a popular game shows its details, and Back returns home', async () => {
        await pm.homePage.verifyPopularGamesShown()
        const gameName = await pm.homePage.openPopularGame(0)
        await pm.gameDetailPage.verifyShowing(gameName)
        await pm.homePage.verifyHidden()

        await pm.gameDetailPage.goBack()
        await pm.homePage.verifyLoaded()
        await pm.homePage.verifyPopularGamesShown()
    })

    for (const genre of GENRES) {
        test(`the ${genre.label} button shows popular ${genre.label} games`, async ({ page }) => {
            const genreRequest = page.waitForRequest(request => request.url().includes(`genres=${genre.value}`))
            await pm.homePage.browseGenre(genre.label)
            await genreRequest

            await pm.resultsPage.verifyGenreResults(genre)
            await pm.homePage.verifyHidden()
        })
    }

    test('the title link returns to the home page', async () => {
        await pm.homePage.browseGenre('RPG')
        await pm.resultsPage.verifyGenreResults({ label: 'RPG', value: 'rpg' })

        await pm.navigateTo.goHome()
        await pm.homePage.verifyLoaded()
        await pm.homePage.verifyPopularGamesShown()
    })
})

test('Home Page', async({page})  => {
    const pom = new HomePage(page)
    await pom.homePageLoaded()
})

test.describe('Home page when the API fails', () => {
    test('shows a server error when popular games cannot load', async ({ page }) => {
        await page.route(url => url.pathname === '/api/games', route => route.fulfill({ status: 500 }))
        const pm = new PageManager(page)
        await pm.homePage.open()
        await pm.homePage.verifyError('Server error (500). Please try again.')
    })

    test('shows a network error when the server cannot be reached', async ({ page }) => {
        await page.route(url => url.pathname === '/api/games', route => route.abort())
        const pm = new PageManager(page)
        await pm.homePage.open()
        await pm.homePage.verifyError('Network error. Check your connection and try again.')
    })
})

test.describe('Home page with mocked games', () => {
    const MOCK_GAMES = [
        { id: 1, name: 'Mock Quest', released: '2025-01-01', rating: 4.2, background_image: '' },
        { id: 2, name: 'Test Racer', released: '2024-06-30', rating: 3.8, background_image: '' },
    ]

    test('shows exactly the games the API returns', async ({ page }) => {
        await page.route(url => url.pathname === '/api/games', route => route.fulfill({ json: { results: MOCK_GAMES } }))
        const pm = new PageManager(page)
        await pm.homePage.open()

        await pm.homePage.verifyPopularGamesShown(MOCK_GAMES.length)
        for (const [index, game] of MOCK_GAMES.entries()) {
            await pm.homePage.verifyPopularGame(index, game)
        }
    })
})
