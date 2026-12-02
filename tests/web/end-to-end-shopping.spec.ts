import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { Helper } from "../../utils/helper";

/**
 * Test Case: Complete customer registration, re-login, and shopping cart journey
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Register a new customer with dynamically generated unique data
 * 2) Log out and log back in
 * 3) Search for and add a known product
 * 4) Validate the product, quantity, price, and cart total
 */
test("End-to-end shopping flow @master @sanity @regression @web", async ({
    page,
    homePage,
}) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const timestamp = Date.now();
    const email = RandomDataUtil.getEmail().replace("@", `-${timestamp}@`);
    const password = RandomDataUtil.getPassword(12);
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email,
        telephone: `55${timestamp.toString().slice(-9)}`,
        password,
    };
    const product = Helper.getProductDetails();

    await test.step("1) Register a new customer", async () => {
        const registerPage = await homePage.clickRegister();
        expect(await registerPage.isRegistrationPageExists()).toBeTruthy();

        const accountCreatedPage = await registerPage.registerCustomer(customer);
        expect(await accountCreatedPage.isAccountCreated()).toBeTruthy();
    });

    await test.step("2) Log out", async () => {
        const logoutPage = await homePage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();
    });

    await test.step("3) Log in with the newly created credentials", async () => {
        const loginPage = await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();

        const myAccountPage = await loginPage.login(customer.email, customer.password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    let shoppingCartPage: import("../../pages/ShoppingCartPage").ShoppingCartPage | undefined;

    await test.step("4) Search for and open the product", async () => {
        const searchResultsPage = await homePage.searchProduct(product.productName);
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();

        const productPage = await searchResultsPage.openProduct(product.productName);
        expect(await productPage.isProductDetailsDisplayed(product.productName)).toBeTruthy();

        shoppingCartPage = await productPage.addToCart(product.productQuantity);
    });

    await test.step("5) Open the shopping cart", async () => {
        expect(shoppingCartPage).toBeTruthy();
        await shoppingCartPage!.openCart();
        expect(await shoppingCartPage!.isShoppingCartDisplayed()).toBeTruthy();
    });

    await test.step("6) Verify the cart product", async () => {
        expect(await shoppingCartPage!.isProductPresent(product.productName)).toBeTruthy();
    });

    await test.step("7) Verify the cart quantity", async () => {
        expect(await shoppingCartPage!.getProductQuantity(product.productName))
            .toBe(product.productQuantity);
    });

    await test.step("8) Verify the product price", async () => {
        expect(await shoppingCartPage!.getProductPrice(product.productName))
            .toBe(product.totalPrice);
    });

    await test.step("9) Verify the applicable cart total", async () => {
        expect(await shoppingCartPage!.getCartTotal()).toBe(product.totalPrice);
    });

    await test.step("10) Verify that the journey completed without page errors", async () => {
        expect(pageErrors).toEqual([]);
    });

    console.log("Completed end-to-end shopping flow successfully!");
});
