import { ApiClient } from "../api/apiClient";
import { LoginResponse } from "../models/auth.model";

export class AuthService {
  private apiClient: ApiClient;
  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }
  async login(username: string, password: string): Promise<LoginResponse> {
    const response = await this.apiClient.post("/auth/login", {
      username,
      password,
    });
    const body = await response.json();
    return body;
  }
}
