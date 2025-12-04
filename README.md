
A complete and well-structured end-to-end automation framework using Playwright,TypeScript, and the Page Object Model (POM). This README explains everything you need to run, understand, and extend the project.

---

# Overview

This framework automates the SauceDemo application using a clean, scalable, maintainable approach. It includes:

* Modular POM architecture (Selectors + Actions)
* Complete functional test suites (Login, Products, Cart, Checkout)
* Utility functions and helpers
* Tag-based test execution
* Environment-based setup using .env

---

# Project Structure

* **fixtures/**

   This folder contains all your test data.
   Example: product test data, checkout test data, etc.

* **pages/**

  This is the heart of the framework.
  Every screen of the app has its own folder with two files:
   **Selectors.ts** all locators live here 
   **Actions.ts** all reusable actions live here

* **utils/**

  Helper functions that are reused across tests.

* **tests/**

  All your test cases are here, grouped by feature:

  login/ → login test cases
  products/ → product page test cases
  cart/ → cart test cases
  checkout/ → checkout flow test cases

  Each folder contains its own *.spec.ts file.

* **.env / .env.example**

  .env contains your real credentials (not committed to Git)
  .env.example contains sample
  new users copy it, rename to .env, and fill their own credentials.

* **playwright.config.ts**

 Your main configuration file:

  Base URL
  Browsers
  Retries
  Reporter
  Test timeout
  Tags / grep config
  Traces and screenshots
  Everything Playwright-related lives here.

* **package.json**

  All project scripts like:
  npm run test


Each page module contains:

* **Selectors** → all locators in one place
* **Actions** → all UI interactions
* **Specs** → actual test cases

---

# Installation

 Make sure you have **Node.js 18+** installed.

 ### Install dependencies
     npm install
 
 ### Install Playwright browsers
     npx playwright install

---

# Environment Setup

The framework uses a `.env` file to store environment variables like URLs and credentials.
we provide an example file:

### Copy `.env.example` → `.env`
    cp .env.example .env

Update values inside `.env` with your own.
Never commit your `.env` file.

---

# Running Tests

  Running this framework is simple. Here are the only commands you need:
  
  Run all test cases
      **npm test**
  Runs the entire suite in headless mode.

  Run specific tests using tags
  If you want to run only a certain module (like @login, @products, @checkout), use:
      **npm run test:byTag -- @login**
  Just replace @login with any tag defined inside your test blocks.

  Run tests in Playwright UI mode
  This opens an interactive dashboard where you can watch tests run, debug failures, and explore test steps:
      **npm run test:ui**

---

# Page Object Model (POM)

  Every module follows a clear, professional POM approach:
  ### Example: Login Flow

  ```ts
  const login = new LoginActions(page);
  await login.navigateToLogin();
  await login.login(users.standard, PASSWORD);
  await login.assertLoginSuccess();
  ```
  This keeps tests clean and avoids repetition.

---

# Test Coverage Summary

### Login Module

* Standard user
* Locked-out user
* Problem user
* Glitch user
* Error user (popup alerts)
* Visual user (UI layout issues)

### Products Module

* Add to cart
* Remove from cart
* Sorting
* Broken UI detections

### Cart Module

* Add/remove validation
* Cart counter logic

### Checkout Module

* Customer information
* Missing field validation
* Checkout overview
* Order completion

---

#  Troubleshooting

### Playwright is not found

Run:

```
npx playwright install
```

### Tag not working

Always wrap tag in quotes:

```
npm run test:byTag -- "@login"
```

### .env not loading

Make sure you duplicated `.env.example` into `.env`.

---

# License

This project is created specifically for the FrontLine QA Automation Test Assessment.

---
