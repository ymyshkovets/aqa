// pageObjects/BasePage.ts
import { type Page, type Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  // Общие элементы, например, кнопка выхода, ссылка на главную
  readonly logoutButton: Locator;
  readonly homeLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutButton = this.page.locator('#user-name');
    this.homeLink = this.page.locator('#password');
  }

  async clickLogout() {
    await this.logoutButton.click();
  }

  async navigateToHome() {
    await this.homeLink.click();
  }

  async validateUrl(url: string){
    await expect(this.page).toHaveURL(url);
  }

  async goto(url: string) {
    await this.page.goto(url); // Или полный URL, если необходимо
  }
}