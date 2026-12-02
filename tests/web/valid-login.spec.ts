import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Valid login flow @master @sanity @regression @web", async ({ homePage }) => {
    const credentials = Helper.getLoginDetails();

    await test.step("1) Navigate to the login page", async () => {
        const loginPage = await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();

        await test.step("2) Submit valid customer credentials", async () => {
            const myAccountPage = await loginPage.login(credentials.email, credentials.password);
            expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        });
    });
});
