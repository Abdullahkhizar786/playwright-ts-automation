import { test } from "@playwright/test";
import { LoginActions } from "../../pages/login/LoginActions";
import { ProductsActions } from "../../pages/products/ProductsActions";
import { PRODUCTS } from "../../fixtures/products";
import * as dotenv from "dotenv";
dotenv.config();

test.describe("@Products Products Test Suite", () => {

  let login: LoginActions;
  let products: ProductsActions;

  test.beforeEach(async ({ page }) => {
    login = new LoginActions(page);
    products = new ProductsActions(page);

    await login.navigateToLogin();
    await login.login(process.env.STANDARD_USER_USERNAME!, process.env.COMMON_PASSWORD!)
  });

  test("Verify all products load on inventory page", async () => {
    await products.assertProductsLoaded();
  });

  test("Add product and then remove it", async () => {
    await products.addProduct(PRODUCTS.BACKPACK);
    await products.removeProduct(PRODUCTS.BACKPACK);
    await products.assertProductRemoved(PRODUCTS.BACKPACK);
  });

  test("Verify product sorting Low to High and High to Low", async () => {
   await products.sortProducts("lohi");
   await products.assertPriceSorting("lohi");

   await products.sortProducts("hilo");
   await products.assertPriceSorting("hilo");
  });

});
