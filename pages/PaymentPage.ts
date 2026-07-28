import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class PaymentPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private nameOnCard = this.page.locator("input[name='name_on_card']");
    private cardNumber = this.page.locator("input[name='card_number']");
    private cvc = this.page.locator("input[name='cvc']");
    private expiryMonth = this.page.locator("input[name='expiry_month']");
    private expiryYear = this.page.locator("input[name='expiry_year']");
    private payAndConfirmButton = this.page.getByRole("button", {
        name: "Pay and Confirm Order"
    });

    async makePayment(
        name: string,
        cardNumber: string,
        cvc: string,
        month: string,
        year: string
    ) {

        await this.nameOnCard.fill(name);
        await this.cardNumber.fill(cardNumber);
        await this.cvc.fill(cvc);
        await this.expiryMonth.fill(month);
        await this.expiryYear.fill(year);

        // Learning only
        await this.page.waitForTimeout(3000);

        await this.payAndConfirmButton.click();

    }

}