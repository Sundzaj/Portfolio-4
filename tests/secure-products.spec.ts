import { test, expect } from "./fixtures/fixtures";

test.describe("Secured tests with auto-login", () => {
  test("GET /auth/me should return logged user", async ({ authClient }) => {
    const response = await authClient.get("/auth/me");
    console.log("Status:", response.status());
    const body = await response.json();
    console.log("Body:", body);
    expect(response.status()).toBe(200);
    expect(body.username).toBe(process.env.TEST_USERNAME);
  });
});
