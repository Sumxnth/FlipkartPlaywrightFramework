import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private productQuantity = this.page.locator(".cart_quantity button");
    private productPrice = this.page.locator(".cart_price p");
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

    async verifyProductQuantity(quantity: string) {

        await expect(this.productQuantity).toHaveText(quantity);

    }

    async verifyProductPrice(price: string) {

        await expect(this.productPrice).toHaveText(price);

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