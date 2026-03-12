import { test, expect } from "@playwright/test";
import { ApiClient } from "../src/api/apiClient";
import { AuthService } from "../src/api/authService";

test.describe("Auth API", () => {
  let apiClient: ApiClient;
  let authService: AuthService;
  test.beforeAll(async () => {
    apiClient = new ApiClient();
    await apiClient.init();
    authService = new AuthService(apiClient);
  });
  test.afterAll(async () => {
    await apiClient.dispose();
  });
  test("User should login and receive token", async () => {
    const result = await authService.login(
      process.env.TEST_USERNAME!,
      process.env.TEST_PASSWORD!,
    );
    console.log("Status:", result.status);
    console.log("Access Token:", result.accessToken);
    expect(result.status).toBe(200);
    expect(result.accessToken).toBeDefined();
    expect(result.refreshToken).toBeDefined();
    expect(result.user.username).toBe(process.env.TEST_USERNAME);
  });
});
