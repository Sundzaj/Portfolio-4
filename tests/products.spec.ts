import { test, expect } from "../tests/fixtures/fixtures";
import { ApiClient } from "../src/api/apiClient";
import Ajv from "ajv";
import { productSchema } from "../src/schemas/product.schema";
import { ProductFactory } from "../src/factories/productFactory";

test.describe("Products API", () => {
  let apiClient: ApiClient;
  test.beforeAll(async () => {
    apiClient = new ApiClient();
    await apiClient.init();
  });
  test.afterAll(async () => {
    await apiClient.dispose();
  });
  test("GET /products should return list of products", async () => {
    const response = await apiClient.get("/products");
    console.log(`Status code: ${response.status()}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    const ajv = new Ajv();
    const validate = ajv.compile(productSchema);
    const isValid = validate(body.products[0]);
    console.log("Schema validation result:", isValid);
    expect(isValid).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.products[0]).toHaveProperty("id");
    expect(body.products[0]).toHaveProperty("title");
  });
  test("POST /products/add should create product with dynamic data", async ({
    authClient,
  }) => {
    const product = ProductFactory.createProduct();
    const response = await authClient.post("/products/add", product);
    console.log("Status:", response.status());
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe(product.title);
  });
});
