import { Locator, Page } from "@playwright/test";

export class LoginPage {
    private readonly page: Page;
    private readonly heading: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly warningAlert: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole("heading", { name: "Returning Customer", exact: true });
        this.emailInput = page.locator("#input-email");
        this.passwordInput = page.locator("#input-password");
        this.loginButton = page.getByRole("button", { name: "Login", exact: true });
        this.warningAlert = page.locator(".alert-danger");
    }

    /** Verifies that the login page is displayed. */
    async isLoginPageExists(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Logs in with customer credentials. */
    async login(email: string, password: string): Promise<import("./MyAccountPage").MyAccountPage> {
        await this.emailInput.fill(email.trim() === "" ? "" : email);
        await this.passwordInput.fill(password.trim() === "" ? "" : password);
        await this.loginButton.click();
        return new (await import("./MyAccountPage")).MyAccountPage(this.page);
    }

    /** Verifies that an authentication warning is displayed. */
    async isLoginWarningDisplayed(expectedWarning: string): Promise<boolean> {
        const warning = this.warningAlert;
        try {
            await warning.waitFor({ state: "visible", timeout: 5000 });
            const text = await warning.innerText();
            return text.includes(expectedWarning)
                || text.includes("exceeded allowed number of login attempts");
        } catch {
            return false;
        }
    }
}
