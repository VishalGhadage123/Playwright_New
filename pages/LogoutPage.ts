import { Locator, Page } from "@playwright/test";

export class LogoutPage {
    private readonly page: Page;
    private readonly heading: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole("heading", { name: "Account Logout", exact: true });
        this.continueButton = page.getByRole("link", { name: "Continue", exact: true });
    }

    /** Verifies that the logout confirmation is displayed. */
    async isLogoutPageExists(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Continues from the logout confirmation page. */
    async clickContinue(): Promise<import("./HomePage").HomePage> {
        await this.continueButton.click();
        return new (await import("./HomePage")).HomePage(this.page);
    }
}
