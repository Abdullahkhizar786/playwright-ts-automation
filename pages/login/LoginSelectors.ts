import { Page, Locator } from "@playwright/test";

export class LoginSelectors {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
 
  constructor(private page: Page) {
  this.usernameInput = this.page.locator('[data-test="username"]');
  this.passwordInput = this.page.locator('[data-test="password"]');
  this.loginButton = this.page.locator('[data-test="login-button"]');
  this.errorMessage = this.page.locator('[data-test="error"]');
  }

}
