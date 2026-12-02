import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Product search flow @master @sanity @regression @web", async ({ homePage }) => {
    const product = Helper.getProductDetails();

    const searchResultsPage = await homePage.searchProduct(product.productName);
    expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
    expect(await searchResultsPage.isProductPresent(product.productName)).toBeTruthy();
});
