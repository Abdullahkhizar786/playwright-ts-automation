import { defineConfig, devices, test } from "@playwright/test";
import * as dotenv from "dotenv";
dotenv.config();

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,

  use: {
    baseURL: process.env.BASE_URL,
    headless: true,
    trace: "on-first-retry",
    screenshot: "only-on-failure"
  },

  reporter: [
    ["html", { outputFolder: "playwright-report", open: "never" }]
  ],

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ],

});
