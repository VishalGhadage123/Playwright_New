import { Locator, Page } from "@playwright/test";

export class AdminLoginPage {
    private readonly page: Page;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByRole("textbox", { name: "Username" });
        this.passwordInput = page.getByRole("textbox", { name: "Password" });
        this.loginButton = page.getByRole("button", { name: /Login/ });
    }

    /** Opens the Admin login page. */
    async open(): Promise<void> {
        await this.page.goto("http://localhost/opencart/upload/admin/index.php");
    }

    /** Logs in to the OpenCart administration portal. */
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
