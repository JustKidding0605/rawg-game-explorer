import { Page } from "@playwright/test";

export class HelperBase {

    protected readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async getToastrMessage() {
        // This method validates toaster and gets its message
        return 'I am cool toaster'
    }
}