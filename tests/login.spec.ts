// tests/example.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage.js';
import { BasePage } from '../pageObjects/BasePage.js';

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
      await loginPage.login(process.env.STANDART_USER as string, process.env.PASSWORD as string);
    });
 
    await test.step('Check URL', async () => {
      await basePage.validateUrl('https://www.saucedemo.com/inventory.html');
    });
  });

  test('Locked user login', async () => {
    await test.step('Fill username, password and click Login button', async () => {
      await loginPage.login(process.env.LOCKED_USER as string, process.env.PASSWORD as string);
    });
 
    await test.step('Check that the warning is displayed', async () => {
      expect(loginPage.errorMessage).toBeVisible();
      expect(loginPage.errorMessage).toContainText("Epic sadface: Sorry, this user has been locked out.");

    });
  });

  test('Username is required', async () => {
    await test.step('Fill password', async () => {
      await loginPage.fillPassword("1234");
    });

    await test.step('Click Login button', async () => {
      await loginPage.clickLoginButton();
    });
 
    await test.step('Check that the warning is displayed', async () => {
      expect(loginPage.errorMessage).toBeVisible();
      expect(loginPage.errorMessage).toContainText("Epic sadface: Username is required");

    });
  });

  test('Password is required', async () => {
    await test.step('Fill username', async () => {
      await loginPage.fillUsername("1234");
    });

    await test.step('Click Login button', async () => {
      await loginPage.clickLoginButton();
    });
 
    await test.step('Check that the warning is displayed', async () => {
      expect(loginPage.errorMessage).toBeVisible();
      expect(loginPage.errorMessage).toContainText("Epic sadface: Password is required");

    });
  });
})