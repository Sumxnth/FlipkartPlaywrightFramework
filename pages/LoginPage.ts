import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { URL } from "../utils/Constants";
import { expect } from "@playwright/test";

export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // Locators
    private email = this.page.locator('input[data-qa="login-email"]');
    private password = this.page.locator('input[data-qa="login-password"]');
    private loginButton = this.page.locator('button[data-qa="login-button"]');

    async open() {
    await this.page.goto(URL.loginUrl, {
        waitUntil: "domcontentloaded",
    });

    await this.email.waitFor({
        state: "visible",
        timeout: 30000,
    });
}
 async login(email: string, password: string) {

    await this.email.fill(email);
    await this.password.fill(password);

    await Promise.all([
        this.page.waitForLoadState("domcontentloaded"),
        this.loginButton.click()
    ]);

    await expect(
        this.page.locator("a").filter({
            hasText: "Logged in as"
        })
    ).toBeVisible({ timeout: 30000 });

}

        async verifyLogin() {

    await expect(
        this.page.locator("a").filter({ hasText: "Logged in as" })
    ).toBeVisible();

}

    }

