import { Page, Locator } from "@playwright/test";

export class CheckoutSelectors {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly checkoutButton: Locator;

  readonly title: Locator;
  readonly summaryCard: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;

  readonly completeHeader: Locator;
  readonly completeMessage: Locator;
  readonly backHomeButton: Locator;

  constructor(private page: Page) {
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');

    this.title = page.locator(".title");
    this.summaryCard = page.locator(".cart_item");
    this.finishButton = page.locator('[data-test="finish"]');
    this.errorMessage = page.locator('[data-test="error"]');

    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeMessage = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }
}
