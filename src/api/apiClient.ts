import { APIRequestContext, request } from "@playwright/test";

export class ApiClient {
  requestContext: APIRequestContext;
  constructor(requestContext?: APIRequestContext) {
    this.requestContext = requestContext!;
  }
  async init() {
    if (!this.requestContext) {
      this.requestContext = await request.newContext({
        baseURL: process.env.BASE_URL || "https://dummyjson.com",
      });
    }
  }
  async dispose() {
    await this.requestContext.dispose();
  }
  async get(endpoint: string) {
    return this.requestContext.get(endpoint);
  }
  async getWithAuth(endpoint: string, token: string) {
    return this.requestContext.get(endpoint, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  async post(endpoint: string, body: any) {
    return this.requestContext.post(endpoint, {
      form: body,
    });
  }
}
