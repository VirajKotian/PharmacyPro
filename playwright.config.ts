import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./",
  timeout: 60 * 2000,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  use: {
    trace: "on",
  },
  projects: [
    // { name: "Auth Setup", testMatch: /authSetup\/.*\.setup\.ts/ },
    {
      name: "Tests",
      testMatch: [/.*\.spec\.ts/],
      use: {
        ...devices["Desktop Chrome"],
        channel: "chrome",
        viewport: { width: 1324, height: 620 },
        // storageState: "playwright/.auth/user.json",
      },
      //   dependencies: ["Auth Setup"],
    },
  ],

  expect: {
    toMatchSnapshot: {
      threshold: 0.3,
      maxDiffPixels: 1602,
      maxDiffPixelRatio: 0.2,
    },
  },
});
