import { test, expect } from "../../fixtures/pageFixtures";

test("Invalid login flow @master @sanity @regression @web", async ({ homePage }) => {
    const loginPage = await homePage.clickLogin();
    expect(await loginPage.isLoginPageExists()).toBeTruthy();

    await loginPage.login("abcxyz@xyz.com", "abcxyx");

    await expect.poll(() => loginPage.isLoginWarningDisplayed(
        "Warning: No match for E-Mail Address and/or Password.",
    ), { timeout: 10000 }).toBeTruthy();
});
