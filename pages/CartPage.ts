import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { URL } from "../utils/Constants";

export class CartPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

   private getProductRow(productName: string) {
    return this.page.locator("#cart_info_table tbody tr").filter({ hasText: productName });
}
    private totalPrice = this.page.locator(".cart_total_price");
    private removeProductButton = this.page.locator(".cart_quantity_delete");
    private proceedToCheckoutButton = this.page.getByText("Proceed To Checkout");
    private orderComment = this.page.locator("textarea[name='message']");
private placeOrderButton = this.page.getByRole("link", { name: "Place Order" });

    async verifyProductInCart(productName: string) {

        await expect(
            this.page.getByText(productName).first()
        ).toBeVisible();

    }

   async verifyProductQuantity(productName: string, quantity: string) {
    const row = this.getProductRow(productName);
    await expect(row.locator(".cart_quantity button")).toHaveText(quantity);
}

async verifyProductPrice(productName: string, price: string) {
    const row = this.getProductRow(productName);
    await expect(row.locator(".cart_price p")).toHaveText(price);
}

    async verifyTotalPrice(price: string) {

        await expect(this.totalPrice).toHaveText(price);

    }

    async removeProductFromCart() {

    await this.removeProductButton.click();

}

async verifyCartIsEmpty() {

    await expect(
        this.page.getByText("Cart is empty!")
    ).toBeVisible();

}

async emptyCartIfNotEmpty() {
    await this.page.goto(`${URL.baseUrl}/view_cart`);
    await this.page.waitForLoadState("domcontentloaded");

    const cartRows = this.page.locator("#cart_info_table tbody tr");
    let itemsInCart = await cartRows.count();
    let attempts = 0;

    while (itemsInCart > 0 && attempts < 30) {
        await this.page.locator(".cart_quantity_delete").first().click();
        await this.page.waitForTimeout(800);
        itemsInCart = await cartRows.count();
        attempts++;
    }
}


async proceedToCheckout() {

    await this.proceedToCheckoutButton.click();

}

async placeOrder(comment: string) {

    await this.orderComment.fill(comment);

    // For learning only
    await this.page.waitForTimeout(3000);

    await this.placeOrderButton.click();

}

}