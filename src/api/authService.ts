import { ApiClient } from "./apiClient";

export class AuthService {
  constructor(private apiClient: ApiClient) {}
  async login(username: string, password: string) {
    const response = await this.apiClient.post(
      "https://dummyjson.com/auth/login",
      {
        username,
        password,
        expiresInMins: 30,
      },
    );
    const body = await response.json();
    console.log("Login response status:", response.status());
    console.log("Login response body:", body);
    if (response.status() !== 200) {
      throw new Error(
        `Login failed: ${response.status()} ${body.message || ""}`,
      );
    }
    return {
      status: response.status(),
      accessToken: body.accessToken,
      refreshToken: body.refreshToken,
      user: body,
    };
  }
}
