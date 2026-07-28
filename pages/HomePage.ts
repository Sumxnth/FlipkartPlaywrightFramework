import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private loggedInUser = this.page.locator("a").filter({
        hasText: "Logged in as"
    });

    private productsButton = this.page.locator("a[href='/products']");

    async verifyUserLoggedIn() {
        await expect(this.loggedInUser).toBeVisible();
    }

    async openProductsPage() {
         await this.page.waitForTimeout(5000);
        await this.productsButton.click();
        await this.page.waitForTimeout(5000);
    }

}