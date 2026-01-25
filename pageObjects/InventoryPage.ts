import type { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly cartIcon: Locator;
  readonly backpackAddBtn: Locator;
  readonly backpackRemoveBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartIcon = this.page.locator('[data-test="shopping-cart-badge"]');
    this.backpackAddBtn = this.page.locator('#add-to-cart-sauce-labs-backpack');
    this.backpackRemoveBtn = this.page.locator('#remove-sauce-labs-backpack');
  }
}
