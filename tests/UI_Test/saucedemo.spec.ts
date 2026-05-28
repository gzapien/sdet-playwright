import { test, expect, errors } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { ProductsPage } from "../../pages/ProductsPage";
import { CartPage } from "../../pages/CartPage";
import { CheckoutPage } from "../../pages/CheckoutPage";

// Credentials provided by Sauce Demo
const VALID_USER = "standard_user";
const LOCKED_USER = "locked_out_user";
const PASSWORD = "secret_sauce";
const ERROR_USER = "error_user";

test.describe("SauceDemo suite", () => {
  test("1 - Successful login takes you to products page", async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    await login.login(VALID_USER, PASSWORD);
    await expect(products.title).toHaveText(/Products/i);
  });

  test("2 - Locked out user shows error message", async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(LOCKED_USER, PASSWORD);
    await expect(login.errorMsg).toContainText("locked out");
  });

  test("3 - Try to login using incorrect Password", async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(ERROR_USER, "PASSWORD");
    await expect(login.errorMsg).toContainText(
      "Username and password do not match",
    );
  });

  test("4 - Products sorting works (Price: low to high)", async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    await login.login(VALID_USER, PASSWORD);
    await products.sortBy("lohi");

    // Get all product prices
    const pricesText = await page
      .locator(".inventory_item_price")
      .allTextContents();

    // Convert "$29.99" -> 29.99
    const actualPrices = pricesText.map((price) =>
      Number(price.replace("$", "")),
    );

    // Create sorted copy
    const expectedPrices = [...actualPrices].sort((a, b) => a - b);

    // Assertion
    expect(actualPrices).toEqual(expectedPrices);
  });

  test("5 - Adding item to cart", async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    const cart = new CartPage(page);
    await login.login(VALID_USER, PASSWORD);
    await products.addProductToCart("Sauce Labs Bike Light");
    await products.goToCart();
    await expect(
      page.locator(".cart_item").filter({ hasText: "Sauce Labs Bike Light" }),
    ).toBeVisible();
  });
});
