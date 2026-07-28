import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private deliveryAddress = this.page.locator("#address_delivery");
    private billingAddress = this.page.locator("#address_invoice");
    private orderComment = this.page.locator("textarea[name='message']");
private placeOrderButton = this.page.getByRole("link", { name: "Place Order" });

    async verifyCheckoutPage() {

        await expect(
            this.page.getByText("Address Details")
        ).toBeVisible();

    }

    async verifyDeliveryAddress() {

        await expect(this.deliveryAddress).toBeVisible();

    }

    async verifyBillingAddress() {

        await expect(this.billingAddress).toBeVisible();

    }

    async placeOrder(comment: string) {

    await this.orderComment.fill(comment);

    await this.page.waitForTimeout(3000); // Learning only

    await this.placeOrderButton.click();

}

}