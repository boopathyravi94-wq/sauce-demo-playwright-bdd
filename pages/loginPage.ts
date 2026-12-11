import { Page } from "@playwright/test";

export class LoginPage {
    constructor(private page: Page) { }
    async enterUsername(username: string) {
        await this.page.locator("#user-name").fill(username)
    }
    async enterPassword(password: string) {
        await this.page.locator('#password').fill(password)
    }
    async clickLogin() {
        await this.page.locator('#login-button').click();
    }
}