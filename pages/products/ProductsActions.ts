import { Page, expect } from "@playwright/test";
import { ProductsSelectors } from "./ProductsSelectors";

export class ProductsActions {
  readonly selectors: ProductsSelectors;

  constructor(private page: Page) {
    this.selectors = new ProductsSelectors(page);
  }

  async assertProductsLoaded() {
    await expect(this.selectors.title).toHaveText("Products");
    await expect(this.selectors.productCards).toHaveCount(6);
  }

  async assertProductRemoved(id: string) {
    await expect(this.selectors.removeButton(id)).not.toBeVisible();
  }

  async addProduct(id: string) {
    await this.selectors.addToCartButton(id).click();
  }

  async removeProduct(id: string) {
    await this.selectors.removeButton(id).click();
  }

  async openCart() {
    await this.selectors.cartIcon.click();
  }

  async sortProducts(option: string) {
   await this.selectors.sortDropdown.scrollIntoViewIfNeeded();
  await this.selectors.sortDropdown.waitFor({ state: "visible" });
  await this.selectors.sortDropdown.selectOption(option);
  }

  async triggerSort(option: string) {
    await this.sortProducts(option);
  }

  async assertProductVisible(name: string) {
    await expect(this.selectors.productName(name)).toBeVisible();
  }

 async assertAllImagesAreSame() {
  const images = this.page.locator(".inventory_item_img img");
  const srcList = await images.evaluateAll((imgs) =>
    imgs.map((img) => (img as HTMLImageElement).src)
   );

  const uniqueSet = new Set(srcList);

  expect(uniqueSet.size).toBe(1);
  }

  async assertPriceSorting(order: "lohi" | "hilo") {
    const prices = await this.page.locator(".inventory_item_price").allTextContents();
    const numericPrices = prices.map(price => parseFloat(price.replace("$", "")));
    const sorted = [...numericPrices].sort((a, b) =>
      order === "lohi" ? a - b : b - a
    );
    await expect(numericPrices).toEqual(sorted);
  }

   async triggerSortWithError(option: string) {
    this.page.once("dialog", async dialog => {
      expect(dialog.message()).toContain("Sorting is broken");
      await dialog.accept();
    });
    await this.selectors.sortDropdown.scrollIntoViewIfNeeded();
    await this.selectors.sortDropdown.selectOption(option);
  }

}
