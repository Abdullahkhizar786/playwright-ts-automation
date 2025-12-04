import { Page, Locator } from "@playwright/test";

export class ProductsSelectors {
  readonly title: Locator;
  readonly productCards: Locator;
  readonly sortDropdown: Locator;
  readonly cartIcon: Locator;

  constructor(private page: Page) {
    this.title = page.locator(".title");
    this.productCards = page.locator(".inventory_item");
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartIcon = page.locator('.shopping_cart_link');
    
  }

  productName(name: string): Locator {
    return this.page.locator(`.inventory_item:has-text("${name}")`);
  }

  addToCartButton(id: string): Locator {
    return this.page.locator(`[data-test="add-to-cart-${id}"]`);
  }

  removeButton(id: string): Locator {
    return this.page.locator(`[data-test="remove-${id}"]`);
  }
}
