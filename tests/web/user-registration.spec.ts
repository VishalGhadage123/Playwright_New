import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";

/**
 * Test Case: User registration flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the registration page
 * 2) Enter dynamically generated customer data
 * 3) Accept the privacy policy and submit
 * 4) Verify account creation and My Account navigation
 */
test("User registration flow @master @sanity @regression @web", async ({
    homePage,
}) => {
    const timestamp = Date.now();
    const baseEmail = RandomDataUtil.getEmail();
    const email = baseEmail.replace("@", `-${timestamp}@`);
    const password = RandomDataUtil.getPassword(12);
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email,
        telephone: `55${timestamp.toString().slice(-9)}`,
        password,
    };

    let registerPage!: import("../../pages/RegisterPage").RegisterPage;
    let accountCreatedPage!: import("../../pages/AccountCreatedPage").AccountCreatedPage;

    await test.step("1) Navigate to the registration page", async () => {
        registerPage = await homePage.clickRegister();
        expect(await registerPage.isRegistrationPageExists()).toBeTruthy();
    });

    await test.step("2) Submit dynamically generated registration data", async () => {
        accountCreatedPage = await registerPage.registerCustomer(customer);
        expect(await accountCreatedPage.isAccountCreated()).toBeTruthy();
    });

    await test.step("3) Verify the newly created account navigation", async () => {
        const myAccountPage = await accountCreatedPage.clickContinue();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log("User registration flow completed successfully!");
});
