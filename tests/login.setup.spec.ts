import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { loginData } from "../test-data/loginData";

test("Login Setup", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        loginData.email,
        loginData.password
    );

    await loginPage.verifyLogin();

    // Save Login Session
    await page.context().storageState({
        path: "auth/auth.json"
    });

});