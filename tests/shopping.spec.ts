import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { productData } from "../test-data/productData";

test.use({
    storageState: "auth/auth.json",
});

test("Shopping Flow", async ({ page }) => {
    
     await page.goto("https://automationexercise.com/");
await page.waitForLoadState("networkidle");


    const homePage = new HomePage(page);

    // Verify Login
    await homePage.verifyUserLoggedIn();


    // Go to Products page
    await homePage.openProductsPage();
    await page.waitForURL("**/products");

    // Product Page
    const productPage = new ProductPage(page);

    // Search Product
    await productPage.searchProduct(
        productData.productName
    );

    // Verify Search Result
    await productPage.verifySearchResult(
        productData.productName
    );

    // Add Product to Cart
    await productPage.addProductToCart();

    // Open Cart
    await productPage.openCart();

    // Cart Page
    const cartPage = new CartPage(page);

    // Verify Product
    await cartPage.verifyProductInCart(
        productData.productName
    );

});