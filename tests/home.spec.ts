import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";

import { loginData } from "../test-data/loginData";
import { productData } from "../test-data/productData";
import { orderData } from "../test-data/orderData";
import { PaymentPage } from "../pages/PaymentPage";
import { paymentData } from "../test-data/paymentData";
import { URL } from "../utils/Constants";

test.setTimeout(60000);

test("Login and Checkout Product", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const paymentPage = new PaymentPage(page);

   

    // Login
    await loginPage.open();

    await loginPage.login(
        loginData.email,
        loginData.password
    );

    await homePage.verifyUserLoggedIn();

    // Ensure clean state before this test's assertions
    await cartPage.emptyCartIfNotEmpty();

    // Search Product
    await homePage.openProductsPage();

    await productPage.searchProduct(
        productData.productName
    );

    await productPage.verifySearchResult(
        productData.productName
    );

    // Add To Cart
    await productPage.addProductToCart();

    await productPage.openCart();

    // Cart Verification
    await cartPage.verifyProductInCart(
        productData.productName
    );

   await cartPage.verifyProductQuantity(
    productData.productName,
    productData.quantity
);

await cartPage.verifyProductPrice(
    productData.productName,
    productData.price
);

    await cartPage.verifyTotalPrice(
        productData.price
    );

    // Checkout
    await cartPage.proceedToCheckout();

    await checkoutPage.verifyCheckoutPage();

    await checkoutPage.verifyDeliveryAddress();

    await checkoutPage.verifyBillingAddress();

    await checkoutPage.placeOrder(
    orderData.comment
);

await paymentPage.makePayment(
    paymentData.name,
    paymentData.cardNumber,
    paymentData.cvc,
    paymentData.month,
    paymentData.year
);

});