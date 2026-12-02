import { Locator, Page } from "@playwright/test";

export class AdminCustomerPage {
    private readonly page: Page;
    private readonly filterToggle: Locator;
    private readonly emailFilter: Locator;
    private readonly filterButton: Locator;
    private readonly customerRows: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly statusSelect: Locator;

    constructor(page: Page) {
        this.page = page;
        this.filterToggle = page.getByRole("button", { name: "" }).filter({ has: page.locator(".fa-filter") });
        this.emailFilter = page.getByRole("textbox", { name: "E-Mail" });
        this.filterButton = page.getByRole("button", { name: /Filter/ });
        this.customerRows = page.locator("#content table.table tbody tr");
        this.firstNameInput = page.locator("#input-firstname");
        this.lastNameInput = page.locator("#input-lastname");
        this.emailInput = page.locator("#input-email");
        this.statusSelect = page.locator("#input-status");
    }

    /** Opens the customer list, preserving the current admin user token. */
    async openCustomerList(): Promise<void> {
        const token = this.page.url().match(/user_token=([^&]+)/)?.[1];
        await this.page.goto(
            `http://localhost/opencart/upload/admin/index.php?route=customer/customer&user_token=${token}`,
        );
    }

    /** Searches the customer list using the email address. */
    async searchByEmail(email: string): Promise<void> {
        await this.page.locator("button[data-toggle='collapse']").first().count();
        const toggle = this.page.getByRole("button", { name: "" }).filter({ has: this.page.locator(".fa-filter") });
        await toggle.click();
        await this.emailFilter.fill(email);
        await this.filterButton.click();
    }

    /** Verifies that exactly one customer row matches. */
    async isExpectedCustomerVisible(email: string): Promise<boolean> {
        const row = this.customerRows.filter({ hasText: email });
        return await row.count() === 1;
    }

    /** Opens the matching customer's edit page. */
    async openCustomerDetails(email: string): Promise<void> {
        const row = this.customerRows.filter({ hasText: email });
        await row.locator("a[href*='route=customer/customer/edit']").click();
    }

    /** Reads first name from the customer edit page. */
    async getFirstName(): Promise<string> {
        return await this.firstNameInput.inputValue();
    }

    /** Reads last name from the customer edit page. */
    async getLastName(): Promise<string> {
        return await this.lastNameInput.inputValue();
    }

    /** Reads email from the customer edit page. */
    async getEmail(): Promise<string> {
        return await this.emailInput.inputValue();
    }

    /** Reads customer status from the customer edit page. */
    async getStatusText(): Promise<string> {
        return await this.statusSelect.locator("option:checked").textContent() ?? "";
    }
}
