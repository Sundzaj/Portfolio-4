import { faker } from "@faker-js/faker";

export class ProductFactory {
  static createProduct() {
    return {
      title: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: Number(faker.commerce.price({ min: 10, max: 1000 })),
      brand: faker.company.name(),
      category: faker.commerce.department(),
    };
  }
}
