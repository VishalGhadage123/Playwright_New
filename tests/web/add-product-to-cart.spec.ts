import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Add product to cart flow @master @sanity @regression @web", async ({ homePage }) => {
    const product = Helper.getProductDetails();

    const searchResultsPage = await homePage.searchProduct(product.productName);
    expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();

    const productPage = await searchResultsPage.openProduct(product.productName);
    expect(await productPage.isProductDetailsDisplayed(product.productName)).toBeTruthy();

    const shoppingCartPage = await productPage.addToCart(product.productQuantity);

    await shoppingCartPage.openCart();
    expect(await shoppingCartPage.isShoppingCartDisplayed()).toBeTruthy();
    expect(await shoppingCartPage.isProductPresent(product.productName)).toBeTruthy();
    expect(await shoppingCartPage.getProductQuantity(product.productName))
        .toBe(product.productQuantity);
});
