import { Page, Locator } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly addToCartBtn: (name: string) => Locator;
  readonly shoppingCart: Locator;
  readonly menuBtn: Locator;
  readonly logoutLink: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator(".product_label, .title");
    this.inventoryItems = page.locator(".inventory_item");
    this.addToCartBtn = (name: string) =>
      page.locator(`.inventory_item:has-text("${name}") button`);
    this.shoppingCart = page.locator(".shopping_cart_link");
    this.menuBtn = page.locator("#react-burger-menu-btn");
    this.logoutLink = page.locator("#logout_sidebar_link");
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
  }

  async addProductToCart(productName: string) {
    await this.addToCartBtn(productName).click();
  }

  async goToCart() {
    await this.shoppingCart.click();
  }

  async sortBy(optionValue: string) {
    await this.sortSelect.selectOption(optionValue);
  }

  async logout() {
    await this.menuBtn.click();
    await this.logoutLink.click();
  }

  async productNames(): Promise<string[]> {
    return this.inventoryItems
      .locator(".inventory_item_name")
      .allTextContents();
  }
}
