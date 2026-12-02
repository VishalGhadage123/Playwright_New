import path from "path";
import { test, expect } from "../../fixtures/pageFixtures";
import { DataProvider } from "../../utils/DataReader";

type LoginTestData = {
    testName: string;
    email: string;
    password: string;
    expected: "success" | "failure";
};

const loginDataPath = path.resolve(process.cwd(), "testdata", "opencart_logindata.json");
const loginTestCases = DataProvider.readJson(loginDataPath) as LoginTestData[];

for (const [index, row] of loginTestCases.entries()) {
    test(`${row.testName} (row ${index + 1}): ${row.expected} login @master @sanity @regression @web`, async ({ homePage }) => {
        const loginPage = await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();

        const email = typeof row.email === "string" && row.email.trim() !== "" ? row.email : "";
        const password = typeof row.password === "string" && row.password.trim() !== "" ? row.password : "";

        const myAccountPage = await loginPage.login(email, password);

        if (row.expected === "success") {
            expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        } else {
            const emailIsBlank = email.trim() === "";
            const passwordIsBlank = password.trim() === "";

            if (emailIsBlank || passwordIsBlank) {
                expect(await loginPage.isLoginPageExists()).toBeTruthy();
            } else {
                await expect.poll(() => loginPage.isLoginWarningDisplayed(
                    "Warning: No match for E-Mail Address and/or Password.",
                ), { timeout: 10000 }).toBeTruthy();
            }
        }
    });
}
