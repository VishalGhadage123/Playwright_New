import { Locator, Page } from "@playwright/test";

export class ProductPage {
    private readonly page: Page;
    private readonly productHeading: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productHeading = page.locator("#content h1");
        this.quantityInput = page.locator("#input-quantity");
        this.addToCartButton = page.locator("#button-cart");
        this.successAlert = page.locator(".alert-success");
    }

    /** Verifies that product details are displayed. */
    async isProductDetailsDisplayed(productName: string): Promise<boolean> {
        return await this.productHeading.filter({ hasText: productName }).isVisible({ timeout: 5000 });
    }

    /** Adds the product to the cart. */
    async addToCart(quantity: string): Promise<import("./ShoppingCartPage").ShoppingCartPage> {
        await this.quantityInput.fill(quantity);
        await this.addToCartButton.click();
        await this.successAlert.waitFor({ state: "visible" });
        return new (await import("./ShoppingCartPage")).ShoppingCartPage(this.page);
    }
}
