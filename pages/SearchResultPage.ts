import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ProductPage } from "./ProductPage";

export class SearchResultPage extends BasePage {

    // Locators
    private firstProduct = this.page.locator(".product-thumb").first();

    // Verify search result
    async verifySearchResult(product: string) {
        await expect(this.page.getByText(product)).toBeVisible();
    }

    // Open first product
    async openFirstProduct() {

        await this.firstProduct.click();

        return new ProductPage(this.page);
    }

}