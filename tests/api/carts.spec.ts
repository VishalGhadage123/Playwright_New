import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";

interface Cart {
    id: number;
    userId: number;
    date: string;
    products: Array<{ productId: number; quantity: number }>;
}

test.describe("FakeStore carts API @master @api", () => {
    test("Get all carts @master @api @sanity", async ({ request }) => {
        const response = await request.get(`${Routes.BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status()).toBe(200);
        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length).toBeGreaterThan(0);
    });

    test("Get cart by ID @master @api @sanity", async ({ request }) => {
        const cartId = 1;
        const route = Routes.GET_CART_BY_ID.replace("{id}", String(cartId));
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const cart = await response.json();
        expect(cart.id).toBe(cartId);
    });

    test("Get carts by date range @master @api", async ({ request }) => {
        const startDate = "2019-01-01";
        const endDate = "2020-12-31";
        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace("{startdate}", startDate)
            .replace("{enddate}", endDate);
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        for (const cart of carts) {
            const cartTime = Date.parse(cart.date);
            expect(cartTime).not.toBeNaN();
            expect(cartTime).toBeGreaterThanOrEqual(Date.parse(startDate));
            expect(cartTime).toBeLessThanOrEqual(Date.parse(`${endDate}T23:59:59Z`));
        }
    });

    test("Get user cart @master @api", async ({ request }) => {
        const userId = 1;
        const route = Routes.GET_USER_CART.replace("{userId}", String(userId));
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        for (const cart of carts) {
            expect(cart.userId).toBe(userId);
        }
    });

    test("Get carts with limit @master @api", async ({ request }) => {
        const limit = 5;
        const route = Routes.GET_CARTS_WITH_LIMIT.replace("{limit}", String(limit));
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length).toBe(limit);
    });

    test("Sort carts ascending @master @api", async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace("{order}", "asc");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const carts = await response.json();
        const ids = carts.map((cart: Cart) => cart.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test("Sort carts descending @master @api", async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace("{order}", "desc");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const carts = await response.json();
        const ids = carts.map((cart: Cart) => cart.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test("Create cart @master @api @regression", async ({ request }) => {
        const cart = {
            userId: 1,
            date: "2020-02-03",
            products: [{ productId: 1, quantity: 2 }],
        };
        const response = await request.post(`${Routes.BASE_URL}${Routes.CREATE_CART}`, { data: cart });
        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(typeof body.id).toBe("number");
        expect(body.userId).toBe(cart.userId);
        expect(body.products).toEqual(cart.products);
    });

    test("Update cart @master @api @regression", async ({ request }) => {
        const cartId = 1;
        const cart = {
            userId: 1,
            date: "2020-02-03",
            products: [{ productId: 1, quantity: 5 }],
        };
        const route = Routes.UPDATE_CART.replace("{id}", String(cartId));
        const response = await request.put(`${Routes.BASE_URL}${route}`, { data: cart });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.id).toBe(cartId);
        expect(body.userId).toBe(cart.userId);
        expect(body.products).toEqual(cart.products);
    });

    test("Delete cart @master @api @regression", async ({ request }) => {
        const cartId = 1;
        const route = Routes.DELETE_CART.replace("{id}", String(cartId));
        const response = await request.delete(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        expect(await response.json()).toBeTruthy();
    });
});
