import { Page } from '@playwright/test'
import { NavigationPage } from './navigation-page'
import { HomePage } from './home-page'
import { ResultsPage } from './results-page'
import { GameDetailPage } from './game-detail-page'

export class PageManager {
    readonly navigateTo: NavigationPage
    readonly homePage: HomePage
    readonly resultsPage: ResultsPage
    readonly gameDetailPage: GameDetailPage

    constructor(page: Page) {
        this.navigateTo = new NavigationPage(page)
        this.homePage = new HomePage(page)
        this.resultsPage = new ResultsPage(page)
        this.gameDetailPage = new GameDetailPage(page)
    }
}
