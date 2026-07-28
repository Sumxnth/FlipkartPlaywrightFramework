import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // Search
    private searchBox = this.page.locator("#search_product");
    private searchButton = this.page.locator("#submit_search");

    // Product
    private addToCartButton = this.page.locator(".add-to-cart").first();

    // Popup
    private viewCartButton = this.page.getByRole("link", {
        name: "View Cart"
    });

    // Cart
    private productPrice = this.page.locator(".cart_price p");
    private totalPrice = this.page.locator(".cart_total_price");

    async searchProduct(productName: string) {

        await this.searchBox.fill(productName);

        // Learning only
        await this.page.waitForTimeout(2000);

        await this.searchButton.click();

    }

    async verifySearchResult(productName: string) {

        await expect(
            this.page.getByText(productName).first()
        ).toBeVisible();

    }

    async addProductToCart() {

        await this.addToCartButton.click();

        await expect(this.viewCartButton).toBeVisible();

    }

    async openCart() {

        await this.viewCartButton.click();

    }

    async verifyProductPrice(price: string) {

        await expect(this.productPrice).toHaveText(price);

    }

    async verifyTotalPrice(price: string) {

        await expect(this.totalPrice).toHaveText(price);

    }

}