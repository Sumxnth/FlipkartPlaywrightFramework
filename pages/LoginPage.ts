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
        await this.page.goto(URL.loginUrl);
    }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
    // Wait for either logged-in indicator OR an error message
    await Promise.race([
        this.page.locator("a").filter({ hasText: "Logged in as" }).waitFor({ timeout: 20000 }),
        this.page.getByText("incorrect").waitFor({ timeout: 20000 }).catch(() => {})
    ]);
}

        async verifyLogin() {

    await expect(
        this.page.locator("a").filter({ hasText: "Logged in as" })
    ).toBeVisible();

}

    }

