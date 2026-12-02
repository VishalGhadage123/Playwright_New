import { Locator, Page } from "@playwright/test";

export class HomePage {
    private readonly page: Page;
    private readonly myAccountLink: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myAccountLink = page.locator("#top-links a[title='My Account']");
        this.registerLink = page.locator("#top-links a[href*='route=account/register']");
        this.loginLink = page.locator("#top-links a[href*='route=account/login']");
        this.logoutLink = page.locator("#top-links a[href*='route=account/logout']");
        this.searchInput = page.locator("header input[name='search']").first();
        this.searchButton = page.locator("header button[type='button']").filter({ has: page.locator(".fa-search") }).first();
    }

    /** Opens the My Account menu. */
    async openMyAccountMenu(): Promise<void> {
        await this.myAccountLink.click();
    }

    /** Navigates to the registration page. */
    async clickRegister(): Promise<import("./RegisterPage").RegisterPage> {
        await this.openMyAccountMenu();
        await this.registerLink.click();
        return new (await import("./RegisterPage")).RegisterPage(this.page);
    }

    /** Navigates to the login page. */
    async clickLogin(): Promise<import("./LoginPage").LoginPage> {
        await this.openMyAccountMenu();
        await this.loginLink.click();
        return new (await import("./LoginPage")).LoginPage(this.page);
    }

    /** Logs out the current customer. */
    async clickLogout(): Promise<import("./LogoutPage").LogoutPage> {
        await this.openMyAccountMenu();
        await this.logoutLink.click();
        return new (await import("./LogoutPage")).LogoutPage(this.page);
    }

    /** Verifies that the logout option is not available after logout. */
    async isLogoutOptionAvailable(): Promise<boolean> {
        await this.openMyAccountMenu();
        return await this.logoutLink.isVisible({ timeout: 3000 }).catch(() => false);
    }

    /** Searches for a product using the header search field. */
    async searchProduct(productName: string): Promise<import("./SearchResultsPage").SearchResultsPage> {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
        return new (await import("./SearchResultsPage")).SearchResultsPage(this.page);
    }
}
