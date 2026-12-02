import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

function validateProduct(product: Product): void {
    expect(typeof product.id, "Product id should be a number").toBe("number");
    expect(typeof product.title, "Product title should be a string").toBe("string");
    expect(typeof product.price, "Product price should be a number").toBe("number");
    expect(typeof product.category, "Product category should be a string").toBe("string");
    expect(typeof product.image, "Product image should be a string").toBe("string");
}

test.describe("FakeStore products API @master @api", () => {
    test("Get all products @master @api @sanity", async ({ request }) => {
        const response = await request.get(`${Routes.BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(response.status()).toBe(200);
        const products = await response.json();
        expect(Array.isArray(products), "Products response should be an array").toBeTruthy();
        expect(products.length, "Products array should not be empty").toBeGreaterThan(0);
        validateProduct(products[0]);
    });

    test("Get product by ID @master @api @sanity", async ({ request }) => {
        const productId = 1;
        const route = Routes.GET_PRODUCT_BY_ID.replace("{id}", String(productId));
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const product = await response.json();
        expect(product.id, "Returned product id should match requested id").toBe(productId);
        validateProduct(product);
    });

    test("Get products with limit @master @api", async ({ request }) => {
        const limit = 5;
        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace("{limit}", String(limit));
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const products = await response.json();
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length, "Returned product count should match limit").toBe(limit);
    });

    test("Sort products ascending @master @api", async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace("{order}", "asc");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const products = await response.json();
        const ids = products.map((product: Product) => product.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test("Sort products descending @master @api", async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace("{order}", "desc");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const products = await response.json();
        const ids = products.map((product: Product) => product.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test("Get all product categories @master @api", async ({ request }) => {
        const response = await request.get(`${Routes.BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
        expect(response.status()).toBe(200);
        const categories = await response.json();
        expect(Array.isArray(categories)).toBeTruthy();
        expect(categories.length, "Category list should not be empty").toBeGreaterThan(0);
    });

    test("Get products by category @master @api", async ({ request }) => {
        const category = "electronics";
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace("{category}", category);
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const products = await response.json();
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length).toBeGreaterThan(0);
        for (const product of products) {
            expect(product.category, "Every product should belong to the requested category").toBe(category);
        }
    });

    test("Create product @master @api @regression", async ({ request }) => {
        const product = RandomDataUtil.generateProductPayload();
        const response = await request.post(`${Routes.BASE_URL}${Routes.CREATE_PRODUCT}`, { data: product });
        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(typeof body.id, "Created product should return an id").toBe("number");
        expect(body.title).toBe(product.title);
        expect(body.price).toBe(product.price);
        expect(body.category).toBe(product.category);
    });

    test("Update product @master @api @regression", async ({ request }) => {
        const productId = 1;
        const product = RandomDataUtil.generateUpdatedProductPayload();
        const route = Routes.UPDATE_PRODUCT.replace("{id}", String(productId));
        const response = await request.put(`${Routes.BASE_URL}${route}`, { data: product });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.id, "Updated product id should match requested id").toBe(productId);
        expect(body.title).toBe(product.title);
        expect(body.price).toBe(product.price);
        expect(body.category).toBe(product.category);
    });

    test("Delete product @master @api @regression", async ({ request }) => {
        const productId = 1;
        const route = Routes.DELETE_PRODUCT.replace("{id}", String(productId));
        const response = await request.delete(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body).toBeTruthy();
    });
});
