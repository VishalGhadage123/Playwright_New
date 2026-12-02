import { Locator, Page } from "@playwright/test";

export class RegisterPage {
    private readonly page: Page;
    private readonly heading: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly telephoneInput: Locator;
    private readonly passwordInput: Locator;
    private readonly confirmPasswordInput: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole("heading", { name: "Register Account", exact: true });
        this.firstNameInput = page.locator("#input-firstname");
        this.lastNameInput = page.locator("#input-lastname");
        this.emailInput = page.locator("#input-email");
        this.telephoneInput = page.locator("#input-telephone");
        this.passwordInput = page.locator("#input-password");
        this.confirmPasswordInput = page.locator("#input-confirm");
        this.privacyPolicyCheckbox = page.locator("input[name='agree']");
        this.continueButton = page.getByRole("button", { name: "Continue", exact: true });
    }

    /** Verifies that the registration page is displayed. */
    async isRegistrationPageExists(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Completes customer registration. */
    async registerCustomer(customer: {
        firstName: string;
        lastName: string;
        email: string;
        telephone: string;
        password: string;
    }): Promise<import("./AccountCreatedPage").AccountCreatedPage> {
        await this.firstNameInput.fill(customer.firstName);
        await this.lastNameInput.fill(customer.lastName);
        await this.emailInput.fill(customer.email);
        await this.telephoneInput.fill(customer.telephone);
        await this.passwordInput.fill(customer.password);
        await this.confirmPasswordInput.fill(customer.password);
        await this.privacyPolicyCheckbox.check();
        await this.continueButton.click();
        return new (await import("./AccountCreatedPage")).AccountCreatedPage(this.page);
    }
}
