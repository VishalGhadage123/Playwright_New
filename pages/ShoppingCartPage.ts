import { Locator, Page } from "@playwright/test";

export class ShoppingCartPage {
    private readonly page: Page;
    private readonly heading: Locator;
    private readonly cartRows: Locator;
    private readonly cartTotals: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.locator("#content h1");
        this.cartRows = page.locator("#content .table-responsive tbody tr");
        this.cartTotals = page.locator("#content .table-bordered tbody tr");
    }

    /** Opens the shopping cart. */
    async openCart(): Promise<ShoppingCartPage> {
        await this.page.locator("#cart").click();
        await this.page.locator("#cart a[href*='route=checkout/cart']").click();
        await this.heading.waitFor({ state: "visible" });
        return this;
    }

    /** Verifies that the shopping cart page is displayed. */
    async isShoppingCartDisplayed(): Promise<boolean> {
        return await this.heading.filter({ hasText: "Shopping Cart" }).isVisible();
    }

    /** Verifies that the expected product is present. */
    async isProductPresent(productName: string): Promise<boolean> {
        return await this.cartRows.filter({ hasText: productName }).count() === 1;
    }

    /** Reads the quantity for the expected product. */
    async getProductQuantity(productName: string): Promise<string> {
        const row = this.cartRows.filter({ hasText: productName });
        return await row.locator("input[name^='quantity']").inputValue();
    }

    /** Reads the unit price for the expected product. */
    async getProductPrice(productName: string): Promise<string> {
        const row = this.cartRows.filter({ hasText: productName });
        return await row.locator("td").nth(4).innerText();
    }

    /** Reads the cart total. */
    async getCartTotal(): Promise<string> {
        const totalRow = this.cartTotals.filter({ hasText: "Total" }).last();
        return await totalRow.locator("td").last().innerText();
    }
}
