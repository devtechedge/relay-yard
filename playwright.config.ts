import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 60000,
  workers: 1,
  fullyParallel: false,
  retries: 1,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3000", trace: "on-first-retry", screenshot: "only-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], launchOptions: { args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] } } }],
  webServer: { command: "npm-run-all build \"start -- -p 3000\"", url: "http://localhost:3000", reuseExistingServer: !process.env.CI, timeout: 120000 },
});
