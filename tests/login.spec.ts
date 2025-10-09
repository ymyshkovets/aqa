// tests/example.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage.js';
import { BasePage } from '../pageObjects/BasePage.js';
import { CREDS } from './_libs/env.js';

test.describe('Login', () => {
  let loginPage: LoginPage; // Объявляем переменfdcv ную для нашего Page Object
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page); // Создаем новый экземпляр LoginPage, передавая ему объект page
    basePage = new BasePage(page);
    await basePage.goto('https://www.saucedemo.com/');
  });

  test('Standart user login', async () => {
    await test.step('Fill username, password and click Login button', async () => {
      await loginPage.login(CREDS.standart_user.username, CREDS.standart_user.password);
    });
 
    await test.step('Check URL', async () => {
      await basePage.validateUrl('https://www.saucedemo.com/inventory.html');
    });
  });

  test('Locked user login', async () => {
    await test.step('Fill username, password and click Login button', async () => {
      await loginPage.login(CREDS.locked_out_user.username, CREDS.locked_out_user.password);
    });
 
    await test.step('Check that the warning is displayed', async () => {
      expect(loginPage.errorMessage).toBeVisible();
      expect(loginPage.errorMessage).toContainText("Epic sadface: Sorry, this user has been locked out.");

    });
  });
})