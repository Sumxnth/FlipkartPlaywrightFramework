import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { CartPage } from "../pages/CartPage";
import { loginData } from "../test-data/loginData";

test("cleanup cart", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(loginData.email, loginData.password);
    await cartPage.emptyCartIfNotEmpty();
});