import { Locator, Page } from "@playwright/test";

export class MyAccountPage {
    private readonly heading: Locator;

    constructor(page: Page) {
        this.heading = page.getByRole("heading", { name: "My Account", exact: true }).first();
    }

    /** Verifies that the My Account page is displayed. */
    async isMyAccountPageExists(): Promise<boolean> {
        return await this.heading.isVisible();
    }
}
