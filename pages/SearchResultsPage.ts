import { Locator, Page } from "@playwright/test";

export class SearchResultsPage {
    private readonly page: Page;
    private readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.locator("#content h1");
    }

    /** Verifies that the search results page is displayed. */
    async isSearchResultsPageExists(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Verifies that the expected product is present in search results. */
    async isProductPresent(productName: string): Promise<boolean> {
        return await this.page.locator(".product-thumb")
            .filter({ hasText: productName }).count() > 0;
    }

    /** Opens the matching product details page. */
    async openProduct(productName: string): Promise<import("./ProductPage").ProductPage> {
        await this.page.locator(".product-thumb").filter({ hasText: productName })
            .getByRole("link", { name: productName, exact: true }).first().click();
        return new (await import("./ProductPage")).ProductPage(this.page);
    }
}
