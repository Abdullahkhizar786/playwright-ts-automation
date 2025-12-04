import { Page, expect } from "@playwright/test";
import { CartSelectors } from "./CartSelectors";

export class CartActions {
  selectors: CartSelectors;

  constructor(private page: Page) {
    this.selectors = new CartSelectors(page);
  }

  async assertCartPageLoaded() {
    await expect(this.selectors.title).toHaveText("Your Cart");
  }

  async assertItemInCart() {
    await expect(this.selectors.cartItems).toHaveCount(1);
  }

  async removeItem(id: string) {
    await this.selectors.removeButton(id).click();
  }

  async clickCheckout() {
    await this.selectors.checkoutButton.click();
  }

  async continueShopping() {
    await this.selectors.continueShoppingButton.click();
  }

  async assertItemRemoved(id: string) {
  await expect(this.selectors.removeButton(id)).not.toBeVisible();
  await expect(this.selectors.cartItem(id)).not.toBeVisible();
  }

}
