import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Logout flow @master @sanity @regression @web", async ({ homePage }) => {
    const credentials = Helper.getLoginDetails();

    const loginPage = await homePage.clickLogin();
    const myAccountPage = await loginPage.login(credentials.email, credentials.password);
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();

    const logoutPage = await homePage.clickLogout();
    expect(await logoutPage.isLogoutPageExists()).toBeTruthy();

    await logoutPage.clickContinue();
    expect(await homePage.isLogoutOptionAvailable()).toBeFalsy();
});
