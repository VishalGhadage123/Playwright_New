import dotenv from "dotenv";
import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { executeQuery } from "../../utils/dbClient";

dotenv.config();

test("OpenCart registered customer UI, Admin, and MySQL e2e @master @db @e2e", async ({
    homePage,
    adminLoginPage,
    adminCustomerPage,
}) => {
    const timestamp = Date.now();
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `opencart-${timestamp}-${RandomDataUtil.getNumber()}@example.com`,
        telephone: `55${timestamp.toString().slice(-9)}`,
        password: RandomDataUtil.getPassword(12),
    };

    let accountCreatedPage: import("../../pages/AccountCreatedPage").AccountCreatedPage;

    await test.step("1) Register customer through the frontend", async () => {
        const registerPage = await homePage.clickRegister();
        expect(await registerPage.isRegistrationPageExists(), "Registration page should be displayed").toBeTruthy();

        accountCreatedPage = await registerPage.registerCustomer(customer);
        expect(
            await accountCreatedPage.isAccountCreated(),
            "Account-created confirmation should be displayed",
        ).toBeTruthy();
    });

    await test.step("2) Verify customer in the OpenCart Admin Portal", async () => {
        await adminLoginPage.open();
        await adminLoginPage.login(
            process.env.ADMIN_USERNAME ?? "",
            process.env.ADMIN_PASSWORD ?? "",
        );

        await adminCustomerPage.openCustomerList();
        await adminCustomerPage.searchByEmail(customer.email);

        expect(
            await adminCustomerPage.isExpectedCustomerVisible(customer.email),
            `Admin customer list should contain exactly one row for ${customer.email}`,
        ).toBeTruthy();

        await adminCustomerPage.openCustomerDetails(customer.email);
        expect(await adminCustomerPage.getFirstName(), "Admin first name should match").toBe(customer.firstName);
        expect(await adminCustomerPage.getLastName(), "Admin last name should match").toBe(customer.lastName);
        expect(await adminCustomerPage.getEmail(), "Admin email should match").toBe(customer.email);
        expect(await adminCustomerPage.getStatusText(), "Admin customer status should be Enabled").toBe("Enabled");
    });

    await test.step("3) Verify customer in the MySQL oc_customer table", async () => {
        const [rows] = await executeQuery(
            "SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?",
            [customer.email],
        );
        const customerRows = rows as Array<{
            firstname: string;
            lastname: string;
            email: string;
            status: number;
            date_added: Date | string;
        }>;

        expect(customerRows.length, "Exactly one database customer should match the unique email").toBe(1);
        expect(customerRows[0].firstname, "Database first name should match").toBe(customer.firstName);
        expect(customerRows[0].lastname, "Database last name should match").toBe(customer.lastName);
        expect(customerRows[0].email, "Database email should match").toBe(customer.email);
        expect(customerRows[0].status, "Database customer status should be enabled").toBe(1);
        expect(customerRows[0].date_added, "Database date_added should exist").toBeTruthy();
    });

    console.log("OpenCart customer UI, Admin, and MySQL journey completed successfully!");
});
