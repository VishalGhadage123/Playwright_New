import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";

test.describe("FakeStore authentication API @master @api", () => {
    test("Successful login @master @api @sanity", async ({ request }) => {
        const response = await request.post(`${Routes.BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: "mor_2314",
                password: "83r5^_",
            },
        });

        expect(response.status(), "Successful login should return status 201").toBe(201);
        const body = await response.json();
        expect(typeof body.token, "Login response should contain a token").toBe("string");
        expect(body.token.length, "Login token should not be empty").toBeGreaterThan(0);
    });

    test("Invalid login @master @api @regression", async ({ request }) => {
        const response = await request.post(`${Routes.BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: "invalid-user",
                password: "invalid-password",
            },
        });

        expect(response.status(), "Invalid login should return status 401").toBe(401);
        const bodyText = await response.text();
        expect(bodyText, "Invalid login should return the expected error").toBe(
            "username or password is incorrect",
        );
    });
});
