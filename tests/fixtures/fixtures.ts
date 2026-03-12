import { test as base, request, expect } from "@playwright/test";
import { ApiClient } from "../../src/api/apiClient";
import { AuthService } from "../../src/services/authService";
import { config } from "../../src/utils/config";

type Fixtures = {
  authClient: ApiClient;
};
export const test = base.extend<Fixtures>({
  authClient: async ({}, use) => {
    const tempClient = new ApiClient();
    await tempClient.init();
    const authService = new AuthService(tempClient);
    const loginResult = await authService.login(
      config.username,
      config.password,
    );
    const token = loginResult.accessToken;
    await tempClient.dispose();
    const requestContext = await request.newContext({
      baseURL: config.baseURL,
      extraHTTPHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    const apiClient = new ApiClient(requestContext);
    await use(apiClient);
    await requestContext.dispose();
  },
});
export { expect };
