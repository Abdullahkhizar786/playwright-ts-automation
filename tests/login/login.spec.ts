import { test } from "@playwright/test";
import { LoginActions } from "../../pages/login/LoginActions";
import { ProductsActions } from "../../pages/products/ProductsActions";
import { measureExecutionTime } from "../../utils/performance/performanceUtils";
import { MenuActions } from "../../pages/common/MenuActions";
import * as dotenv from "dotenv";
dotenv.config();

test.describe("@login Login Scenarios - All Users", () => {

  let login: LoginActions;
  let products: ProductsActions;
  let menu: MenuActions;

  test.beforeEach(async ({ page }) => {
    login = new LoginActions(page);
    products = new ProductsActions(page);
    menu = new MenuActions(page);
  
    await login.navigateToLogin();
  });

  test("standard_user should login and logout successfully", async () => {
    await login.login(process.env.STANDARD_USER_USERNAME!, process.env.COMMON_PASSWORD!);
    await login.assertLoginSuccess();
    await menu.logout();
  });

  test("locked_out_user should NOT login", async () => {
    await login.login(process.env.LOCKED_OUT_USER_USERNAME!, process.env.COMMON_PASSWORD!);
    await login.assertLoginFailure();
  });

  test("problem_user should login but all product images should be the same", async () => {
    await login.login(process.env.PROBLEM_USER_USERNAME!, process.env.COMMON_PASSWORD!);
    await login.assertLoginSuccess();
    await products.assertAllImagesAreSame();
  });

  test("performance_glitch_user should login slow", async () => {
    const duration = await measureExecutionTime(async () => {
    await login.login(process.env.PERFORMANCE_GLITCH_USER_USERNAME!, process.env.COMMON_PASSWORD!);
    await login.assertLoginSuccess();
    });
    console.log("Login time (ms):", duration);
    await login.assertLoginTookLongerThan(duration, 2000);
  });

  test("error_user should login with unexpected UI behavior", async () => {
     await login.login(process.env.ERROR_USER_USERNAME!, process.env.COMMON_PASSWORD!);
    await login.assertLoginSuccess();
    await products.triggerSortWithError("hilo");
  });

  test("visual_user should login but layout may break", async () => {
    await login.login(process.env.VISUAL_USER_USERNAME!, process.env.COMMON_PASSWORD!);
    await login.assertLoginSuccess();
  });

  test("Login should fail when required credentials are missing", async () => {
   await login.login("", process.env.COMMON_PASSWORD!);
   await login.assertLoginFailure();
   await login.login(process.env.STANDARD_USER_USERNAME!, "");
   await login.assertLoginFailure();
  });

  test("Login should fail when provided credentials are invalid", async () => {
  await login.login("invalid_user_123", process.env.COMMON_PASSWORD!);
  await login.assertLoginFailure();
  await login.login(process.env.STANDARD_USER_USERNAME!, "wrong_password");
  await login.assertLoginFailure();
});

});
