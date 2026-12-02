import { Locator, Page } from "@playwright/test";

export class AccountCreatedPage {
    private readonly page: Page;
    private readonly heading: Locator;
    private readonly continueLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole("heading", { name: "Your Account Has Been Created!", exact: true });
        this.continueLink = page.getByRole("link", { name: "Continue", exact: true });
    }

    /** Verifies that account creation succeeded. */
    async isAccountCreated(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Continues to the My Account dashboard. */
    async clickContinue(): Promise<import("./MyAccountPage").MyAccountPage> {
        await this.continueLink.click();
        return new (await import("./MyAccountPage")).MyAccountPage(this.page);
    }
}
