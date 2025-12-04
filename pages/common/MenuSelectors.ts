import { Page, Locator } from "@playwright/test";

export class MenuSelectors {
  readonly menuButton: Locator;
  readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    this.menuButton = this.page.locator("#react-burger-menu-btn");
    this.logoutButton = this.page.locator("#logout_sidebar_link");
  }
}