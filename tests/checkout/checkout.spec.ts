import { test } from "@playwright/test";
import { LoginActions } from "../../pages/login/LoginActions";
import { ProductsActions } from "../../pages/products/ProductsActions";
import { CheckoutActions } from "../../pages/checkout/CheckoutActions";
import { PRODUCTS } from "../../fixtures/products";
import { CHECKOUT } from "../../fixtures/checkout";
import * as dotenv from "dotenv";
dotenv.config();

test.describe("@Checkout Checkout Test Suite", () => {

  let products: ProductsActions;
  let checkout: CheckoutActions;

  test.beforeEach(async ({ page }) => {
    const login = new LoginActions(page);

    await login.navigateToLogin();
    await login.login(process.env.STANDARD_USER_USERNAME!, process.env.COMMON_PASSWORD!);
    await login.assertLoginSuccess();

    products = new ProductsActions(page);
    checkout = new CheckoutActions(page);
  });

  test("Verify checkout flow completes successfully", async () => {
    await products.addProduct(PRODUCTS.BACKPACK);
    await products.openCart();
    await checkout.assertCartPageLoaded();
    await checkout.proceedToCheckout();
    await checkout.assertInfoPageLoaded();
    await checkout.fillCheckoutDetails(CHECKOUT.FIRST_NAME, CHECKOUT.LAST_NAME, CHECKOUT.POSTAL_CODE);
    await checkout.continue();
    await checkout.assertOrderSummaryLoaded();
    await checkout.finishOrder();
    await checkout.assertOrderComplete();
  });

  test("Verify missing first name should show error", async () => {
    await products.addProduct(PRODUCTS.BIKE_LIGHT);
    await products.openCart();
    await checkout.proceedToCheckout();
    await checkout.fillCheckoutDetails("", CHECKOUT.LAST_NAME, CHECKOUT.POSTAL_CODE);
    await checkout.continue();
    await checkout.assertErrorMessageContains("Error: First Name is required");
  });

  test("Verify cancel checkout redirects back to cart", async () => {
    await products.addProduct(PRODUCTS.BOLT_TSHIRT);
    await products.openCart();
    await checkout.proceedToCheckout();
    await checkout.fillCheckoutDetails(CHECKOUT.FIRST_NAME, CHECKOUT.LAST_NAME, CHECKOUT.POSTAL_CODE);
    await checkout.selectors.cancelButton.click();
    await checkout.assertTitleIs("Your Cart");
  });

});
