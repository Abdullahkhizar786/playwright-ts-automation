import { test } from "@playwright/test";
import { LoginActions } from "../../pages/login/LoginActions";
import { ProductsActions } from "../../pages/products/ProductsActions";
import { CartActions } from "../../pages/cart/CartActions";
import { PRODUCTS } from "../../fixtures/products";
import * as dotenv from "dotenv";
dotenv.config();

test.describe("@Cart Cart Test Suite", () => {

  let login: LoginActions;
  let products: ProductsActions;
  let cart: CartActions;

  test.beforeEach(async ({ page }) => {
    login = new LoginActions(page);
    products = new ProductsActions(page);
    cart = new CartActions(page);

    await login.navigateToLogin();
    await login.login(process.env.STANDARD_USER_USERNAME!, process.env.COMMON_PASSWORD!);
  });

  test("Add product then check it appears in cart", async () => {
    await products.addProduct(PRODUCTS.BACKPACK);
    await products.openCart();
    await cart.assertCartPageLoaded();
    await cart.assertItemInCart();
  });

 test("Remove item from cart", async () => {
  await products.addProduct(PRODUCTS.BIKE_LIGHT);
  await products.openCart();
  await cart.assertCartPageLoaded();
  await cart.removeItem(PRODUCTS.BIKE_LIGHT);
  await cart.assertItemRemoved(PRODUCTS.BIKE_LIGHT);
  });


  test("Continue shopping from cart", async () => {
    await products.addProduct(PRODUCTS.FLEECE_JACKET);
    await products.openCart();
    await cart.assertCartPageLoaded();
    await cart.continueShopping();
    await products.assertProductsLoaded();
  });

  test("Navigate from cart to checkout page", async ({ page }) => {
    await products.addProduct(PRODUCTS.ONESIE);
    await products.openCart();
    await cart.assertCartPageLoaded();
    await cart.clickCheckout();
    await page.waitForURL("**/checkout-step-one.html");
  });

});
