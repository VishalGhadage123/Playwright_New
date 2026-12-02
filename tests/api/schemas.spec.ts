import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import productSchema from "../../api/schemas/product_api_schema.json";
import userSchema from "../../api/schemas/user_api_schema.json";
import cartSchema from "../../api/schemas/cart_api_schema.json";
import { Routes } from "../../api/endpoints/routes";

const ajv = new Ajv({ allErrors: true });

test.describe("FakeStore JSON schema validation @master @api", () => {
    test("Product response schema @master @api @sanity", async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace("{id}", "1");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();

        const validate = ajv.compile(productSchema);
        expect(validate(body), `Product schema errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
    });

    test("User response schema @master @api @sanity", async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace("{id}", "1");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();

        const validate = ajv.compile(userSchema);
        expect(validate(body), `User schema errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
    });

    test("Cart response schema @master @api @sanity", async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace("{id}", "1");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();

        const validate = ajv.compile(cartSchema);
        expect(validate(body), `Cart schema errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
    });
});
