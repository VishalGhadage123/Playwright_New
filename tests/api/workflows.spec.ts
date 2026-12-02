import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

test.describe("FakeStore API CRUD workflows @master @api", () => {
    test("Product CRUD workflow @master @api @e2e", async ({ request }) => {
        const createPayload = RandomDataUtil.generateProductPayload();
        const createResponse = await request.post(`${Routes.BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: createPayload,
        });
        expect(createResponse.status()).toBe(201);
        const createdProduct = await createResponse.json();
        expect(typeof createdProduct.id).toBe("number");

        const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
        const updateRoute = Routes.UPDATE_PRODUCT.replace("{id}", String(createdProduct.id));
        const updateResponse = await request.put(`${Routes.BASE_URL}${updateRoute}`, {
            data: updatePayload,
        });
        expect(updateResponse.status()).toBe(200);
        const updatedProduct = await updateResponse.json();
        expect(updatedProduct.id).toBe(createdProduct.id);
        expect(updatedProduct.title).toBe(updatePayload.title);
        expect(updatedProduct.price).toBe(updatePayload.price);

        const deleteRoute = Routes.DELETE_PRODUCT.replace("{id}", String(createdProduct.id));
        const deleteResponse = await request.delete(`${Routes.BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });

    test("User CRUD workflow @master @api @e2e", async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        const createResponse = await request.post(`${Routes.BASE_URL}${Routes.CREATE_USER}`, {
            data: createPayload,
        });
        expect(createResponse.status()).toBe(201);
        const createdUser = await createResponse.json();
        expect(typeof createdUser.id).toBe("number");

        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        const updateRoute = Routes.UPDATE_USER.replace("{id}", String(createdUser.id));
        const updateResponse = await request.put(`${Routes.BASE_URL}${updateRoute}`, {
            data: updatePayload,
        });
        expect(updateResponse.status()).toBe(200);
        const updatedUser = await updateResponse.json();
        expect(typeof updatedUser, "Update user response should be a JSON object").toBe("object");
        if (updatedUser.email !== undefined) {
            expect(updatedUser.email).toBe(updatePayload.email);
        }
        if (updatedUser.username !== undefined) {
            expect(updatedUser.username).toBe(updatePayload.username);
        }

        const deleteRoute = Routes.DELETE_USER.replace("{id}", String(createdUser.id));
        const deleteResponse = await request.delete(`${Routes.BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });

    test("Cart CRUD workflow @master @api @e2e", async ({ request }) => {
        const createPayload = {
            userId: 1,
            date: "2020-02-03",
            products: [{ productId: 1, quantity: 2 }],
        };
        const createResponse = await request.post(`${Routes.BASE_URL}${Routes.CREATE_CART}`, {
            data: createPayload,
        });
        expect(createResponse.status()).toBe(201);
        const createdCart = await createResponse.json();
        expect(typeof createdCart.id).toBe("number");
        expect(createdCart.userId).toBe(createPayload.userId);
        expect(createdCart.products).toEqual(createPayload.products);

        const updatePayload = {
            userId: createPayload.userId,
            date: createPayload.date,
            products: [{ productId: 1, quantity: 7 }],
        };
        const updateRoute = Routes.UPDATE_CART.replace("{id}", String(createdCart.id));
        const updateResponse = await request.put(`${Routes.BASE_URL}${updateRoute}`, {
            data: updatePayload,
        });
        expect(updateResponse.status()).toBe(200);
        const updatedCart = await updateResponse.json();
        expect(updatedCart.id).toBe(createdCart.id);
        expect(updatedCart.products[0].quantity).toBe(7);

        const deleteRoute = Routes.DELETE_CART.replace("{id}", String(createdCart.id));
        const deleteResponse = await request.delete(`${Routes.BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });
});
