import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SearchResultPage } from "../pages/SearchResultPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { productData } from "../test-data/productData";

test("Shopping Flow", async ({ page }) => {

    const homePage = new HomePage(page);

    const searchResultPage = await homePage.searchProduct(
        productData.productName
    );

    await searchResultPage.verifySearchResult(
        productData.productName
    );

    const productPage = await searchResultPage.openFirstProduct();

    await productPage.verifyProduct(
        productData.productName
    );

    await productPage.addToCart();

    const cartPage = await productPage.openCart();

    await cartPage.verifyProduct(
        productData.productName
    );

});