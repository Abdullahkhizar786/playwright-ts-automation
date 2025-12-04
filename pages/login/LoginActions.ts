import { Page, expect } from "@playwright/test";
import { LoginSelectors } from "./LoginSelectors";

export class LoginActions {
  selectors: LoginSelectors;

  constructor(private page: Page) {
    this.selectors = new LoginSelectors(page);
  }

  async navigateToLogin() {
    await this.page.goto("/");
  }

  async login(username: string, password: string) {
    await this.selectors.usernameInput.fill(username);
    await this.selectors.passwordInput.fill(password);
    await this.selectors.loginButton.click();
  }

  async assertLoginSuccess() {
    await this.page.waitForURL("**/inventory.html");
  }

  async assertLoginFailure() {
    await expect(this.selectors.errorMessage).toBeVisible();
  }

  async assertLoginTookLongerThan(duration: number, minMs: number) {
    await expect(duration).toBeGreaterThan(minMs);
  }
}