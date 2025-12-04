import { Page, Locator } from "@playwright/test";

export class CartSelectors {
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(private page: Page) {
    this.title = page.locator(".title");
    this.cartItems = page.locator(".cart_item");
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  removeButton(id: string): Locator {
    return this.page.locator(`[data-test="remove-${id}"]`);
  }

  cartItem(id: string) {
   return this.page.locator(`[data-test="item-${id}"]`);
  }
}
