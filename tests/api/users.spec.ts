import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

interface User {
    id: number;
    email: string;
    username: string;
}

test.describe("FakeStore users API @master @api", () => {
    test("Get all users @master @api @sanity", async ({ request }) => {
        const response = await request.get(`${Routes.BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(response.status()).toBe(200);
        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length).toBeGreaterThan(0);
    });

    test("Get user by ID @master @api @sanity", async ({ request }) => {
        const userId = 1;
        const route = Routes.GET_USER_BY_ID.replace("{id}", String(userId));
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const user = await response.json();
        expect(user.id).toBe(userId);
    });

    test("Get users with limit @master @api", async ({ request }) => {
        const limit = 5;
        const route = Routes.GET_USERS_WITH_LIMIT.replace("{limit}", String(limit));
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length).toBe(limit);
    });

    test("Sort users ascending @master @api", async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace("{order}", "asc");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const users = await response.json();
        const ids = users.map((user: User) => user.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test("Sort users descending @master @api", async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace("{order}", "desc");
        const response = await request.get(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const users = await response.json();
        const ids = users.map((user: User) => user.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test("Create user @master @api @regression", async ({ request }) => {
        const user = RandomDataUtil.generateUserPayload();
        const response = await request.post(`${Routes.BASE_URL}${Routes.CREATE_USER}`, { data: user });
        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(typeof body.id, "Created user should return an id").toBe("number");
        expect(typeof body, "Create user response should be a JSON object").toBe("object");
    });

    test("Update user @master @api @regression", async ({ request }) => {
        const userId = 1;
        const user = RandomDataUtil.generateUserUpdatePayload();
        const route = Routes.UPDATE_USER.replace("{id}", String(userId));
        const response = await request.put(`${Routes.BASE_URL}${route}`, { data: user });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(typeof body, "Update user response should be a JSON object").toBe("object");
        if (body.email !== undefined) {
            expect(body.email).toBe(user.email);
        }
        if (body.username !== undefined) {
            expect(body.username).toBe(user.username);
        }
    });

    test("Delete user @master @api @regression", async ({ request }) => {
        const userId = 1;
        const route = Routes.DELETE_USER.replace("{id}", String(userId));
        const response = await request.delete(`${Routes.BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        expect(await response.json()).toBeTruthy();
    });
});
