# API Test Automation Framework (Playwright + TypeScript)

Automated API testing framework built with **Playwright**, **TypeScript**, and **Node.js**.
The project demonstrates modern test automation practices such as **API client abstraction, service layer, fixtures, dynamic test data generation, and CI integration**.

---

# Project Overview

This project contains automated tests for a public REST API.
It demonstrates how to build a maintainable and scalable API testing framework using Playwright.

Main features:

* API testing with Playwright
* Service layer abstraction
* Reusable API client
* Authentication handling
* Custom Playwright fixtures
* Dynamic test data generation using Faker
* Factory pattern for test data
* Environment configuration via `.env`
* CI integration with GitHub Actions

---

# Tech Stack

* Playwright
* TypeScript
* Node.js
* Faker (@faker-js/faker)
* GitHub Actions

---

# Installation

Install dependencies:

```
npm install
```

Install Playwright browsers:

```
npx playwright install
```

---

# Environment Configuration

Create a `.env` file in the project root.

Example:

```
BASE_URL=https://dummyjson.com
TEST_USERNAME=kminchelle
TEST_PASSWORD=0lelplR
```

---

# Running Tests

Run all tests:

```
npx playwright test
```

Run specific test file:

```
npx playwright test tests/products/products.spec.ts
```

---

# Example Test Scenario

Example API test:

```
POST /products/add
```

Test flow:

1. Generate dynamic product data using **Faker**
2. Send POST request to API
3. Verify response status
4. Validate returned product data

Example snippet:

```
const product = ProductFactory.createProduct();

const response = await authClient.post('/products/add', product);

expect(response.status()).toBe(201);
```

---

# Test Data Generation

The project uses **Faker** and **Factory Pattern** to generate dynamic test data.

Example:

```
const product = ProductFactory.createProduct();
```

This approach prevents issues with static test data and improves test reliability.

---

# Authentication Handling

Authentication is handled using:

* `AuthService`
* custom Playwright fixture
* automatic token injection

This allows writing tests like:

```
test('GET /auth/me', async ({ authClient }) => {
  const response = await authClient.get('/auth/me');
});
```

---

# Continuous Integration

The project includes **GitHub Actions** workflow that automatically runs tests on:

* push
* pull request

CI steps:

1. Install dependencies
2. Install Playwright browsers
3. Run test suite
4. Upload Playwright report

---

# Example Test Types

The framework supports multiple test types:

* Authentication tests
* API GET tests
* API POST tests
* Negative tests
* Dynamic data tests

---

# Author

Dawid Januszko

QA Automation Engineer (in progress)
Portfolio project demonstrating API test automation using Playwright.

---
