// tests/example.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage.js';
import { BasePage } from '../pageObjects/BasePage.js';

test.describe('Login', () => {
  let loginPage: LoginPage; // Объявляем переменную для нашего Page Object
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page); // Создаем новый экземпляр LoginPage, передавая ему объект page
    basePage = new BasePage(page);
    await basePage.goto('https://www.saucedemo.com/');
  });

  test('Success login', async () => {
    await test.step('Fill username, password and click Login button', async () => {
      await loginPage.login('standard_user', 'secret_sauce');
    });
 
    await test.step('Check URL', async () => {
      await basePage.validateUrl('https://www.saucedemo.com/inventory.html');
    });
  });
});
