import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  // Селекторы для элементов

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.page.locator('#user-name');
    this.passwordInput = this.page.locator('#password');
    this.loginButton = this.page.locator('#login-button');
    this.errorMessage = this.page.locator('[data-test="error');


  }

  // Метод для ввода имени пользователя
  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  // Метод для ввода пароля
  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  // Метод для нажатия кнопки логина
  async clickLoginButton() {
    await this.loginButton.click();
  }

  // Метод для выполнения полного логина
  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  // Метод для получения текста сообщения об ошибке
  async getErrorMessage(): Promise<string> {
    return this.errorMessage.textContent() || '';
  }

}