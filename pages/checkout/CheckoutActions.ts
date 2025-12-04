import { expect, Page } from "@playwright/test";
import { CheckoutSelectors } from "./CheckoutSelectors";

export class CheckoutActions {
  assertOnProductsOrCart() {
      throw new Error("Method not implemented.");
  }
  readonly selectors: CheckoutSelectors;

  constructor(private page: Page) {
    this.selectors = new CheckoutSelectors(page);
  }

  async assertCartPageLoaded() {
    await expect(this.selectors.title).toHaveText("Your Cart");
  }

  async finishOrder() {
    await this.selectors.finishButton.click();
  }

  async proceedToCheckout() {
    await this.selectors.checkoutButton.click();
  }

  async assertInfoPageLoaded() {
    await expect(this.selectors.title).toHaveText("Checkout: Your Information");
    await expect(this.selectors.firstName).toBeVisible();
  }

  async fillCheckoutDetails(first: string, last: string, postal: string) {
    await this.selectors.firstName.fill(first);
    await this.selectors.lastName.fill(last);
    await this.selectors.postalCode.fill(postal);
  }

  async continue() {
    await this.selectors.continueButton.click();
  }

  async assertOverviewPageLoaded() {
    await expect(this.selectors.title).toHaveText("Checkout: Overview");
    await expect(this.selectors.summaryCard.first()).toBeVisible();
  }

  async finish() {
    await this.selectors.finishButton.click();
  }

  async assertOrderComplete() {
    await expect(this.selectors.completeHeader).toHaveText("Thank you for your order!");
    await expect(this.selectors.completeMessage).toBeVisible();
    await expect(this.selectors.backHomeButton).toBeVisible();
  }

  async errorMessage() {
    return this.selectors.errorMessage;
  }

  async assertErrorMessageContains(text: string) {
    await expect(await this.errorMessage()).toContainText(text);
  }

  async assertTitleIs(text: string) {
    await expect(this.selectors.title).toHaveText(text);
  }

  async assertOrderSummaryLoaded() {
    await expect(this.selectors.title).toHaveText("Checkout: Overview");
    await expect(this.selectors.summaryCard.first()).toBeVisible();
  }


}
