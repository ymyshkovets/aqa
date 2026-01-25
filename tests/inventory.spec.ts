// tests/example.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage.js';
import { BasePage } from '../pageObjects/BasePage.js';
import { InventoryPage } from '../pageObjects/InventoryPage.js';

test.describe('Login', () => {
  let loginPage: LoginPage; // Объявляем переменfdcv ную для нашего Page Object
  let basePage: BasePage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page); // Создаем новый экземпляр LoginPage, передавая ему объект page
    basePage = new BasePage(page);
    inventoryPage = new InventoryPage(page);
    await basePage.goto('https://www.saucedemo.com/');
    await loginPage.login(process.env.STANDART_USER as string, process.env.PASSWORD as string);
    await basePage.validateUrl('https://www.saucedemo.com/inventory.html');
  });

  test('The cart is empty for the 1st login', async () => {
    await test.step('Check that the cart icon does not contain any number', async () => {
      expect(inventoryPage.cartIcon).not.toBeVisible();
    });
  });

  test('The user can add item in the cart', async () => {
    await test.step('Click Add button near the packpack', async () => {
      await inventoryPage.backpackAddBtn.click();
    });

    await test.step('Check that add button is no longer displayed', async () => {
      await expect(inventoryPage.backpackAddBtn).not.toBeVisible();
    });

    await test.step('Check that remove button is displayed', async () => {
      await expect(inventoryPage.backpackRemoveBtn).toBeVisible();
    });
    await test.step('Check that the cart icon increased', async () => {
      expect(inventoryPage.cartIcon).toHaveText('1');
    });
  });
});
