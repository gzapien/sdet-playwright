import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutBtn: Locator;
  readonly removeBtn: (name: string) => Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator(".cart_item");
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.removeBtn = (name: string) =>
      page.locator(`.cart_item:has-text("${name}") button'`);
  }

  async removeProduct(name: string) {
    await this.removeBtn(name).click();
  }

  async goToCheckout() {
    await this.checkoutBtn.click();
  }

  async cartItemNames(): Promise<string[]> {
    return this.cartItems.locator(".inventory_item_name").allTextContents();
  }
}
