import { Page } from "@playwright/test";
import { MenuSelectors } from "./MenuSelectors";

export class MenuActions {
  private readonly selectors: MenuSelectors;

  constructor(private readonly page: Page) {
    this.selectors = new MenuSelectors(page);
  }

  async openMenu() {
    if (await this.selectors.menuButton.isVisible()) {
      await this.selectors.menuButton.click();
      await this.page.waitForTimeout(300);
    }
  }

  async logout() {
    try {
      await this.openMenu();

      if (await this.selectors.logoutButton.isVisible()) {
        await this.selectors.logoutButton.click();
      }
    } catch (error) {
    }
  }
}
