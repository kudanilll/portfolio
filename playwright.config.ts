import { defineConfig, devices } from "@playwright/test";

// E2E_PORT: run on another port when 3000 is taken by a different app
const port = process.env.E2E_PORT ?? "3100";
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  // The intro alone runs for nearly the default 5s wait
  expect: { timeout: 10_000 },
  use: { baseURL, locale: "en-US", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "mobile", use: devices["Pixel 7"] },
  ],
  webServer: {
    command: `bun run start --hostname localhost --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
