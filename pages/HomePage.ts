import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private loggedInUser = this.page.locator("a").filter({
        hasText: "Logged in as"
    });

   private productsButton = this.page.getByRole("link", {
    name: "Products"
});

    async verifyUserLoggedIn() {
        await expect(this.loggedInUser).toBeVisible();
    }

  async openProductsPage() {
    await this.productsButton.click();
    await expect(this.page).toHaveURL(/.*products.*/, {
        timeout: 30000,
});
}
}