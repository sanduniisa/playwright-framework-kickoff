import { defineConfig, devices } from "@playwright/test";
import "dotenv/config";
import { resolveEnvironment } from "./config/environments";

declare const process: {
  env: {
    CI?: string;
    REQRES_API_KEY?: string;
    TEST_ENV?: string;
    SAUCEDEMO_URL?: string;
    PARABANK_URL?: string;
    REQRES_URL?: string;
    MOCK_API_URL?: string;
  };
};

// Selects dev/qa/stg/prod URLs — see config/environments.ts to add environments or apps.
const env = resolveEnvironment(process.env.TEST_ENV);

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // includes configurations for test framework
  testDir: "./tests",
  //testDir: path.resolve(__dirname, "tests")

  // Test execution speed settings
  timeout: 30000,
  fullyParallel: true,
  workers: 3,

  // Retry failed tests
  retries: 1,

  // Reporter
  reporter: "html",

  // Global test settings
  use: {
    // Required for downloads
    acceptDownloads: true,

    // Headless mode: true = no browser window, false = see browser
    // CI runners have no display server, so headed mode must stay off there
    headless: !!process.env.CI,

    // Slow down browser actions (in milliseconds) - useful for watching tests locally only
    launchOptions: {
      slowMo: process.env.CI ? 0 : 1000,
    },

    // Screenshot on failure
    screenshot: "only-on-failure",

    // Video on failure
    video: "retain-on-failure",

    // Navigation timeout
    navigationTimeout: 15000,
    //cant have two global baseURL settings, so we will set them in the project level
    // Base URL for API requests (reqres.in)
    // baseURL: 'https://reqres.in',

    // // Base URL for for the demo mocking site (demo.playwright.dev)
    // MockbaseURL: 'https://demo.playwright.dev/api-mocking',

    // Extra HTTP headers sent with every request
    // extraHTTPHeaders: {
    //   Accept: 'application/json',
    //   'x-api-key': process.env.REQRES_API_KEY ?? 'free_user_3E75Ai3rComzXI0NWpSXIL6LG7b',
    // },

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  projects: [
    //-------------
    //SETUP PROJECTS: Run first to create auth state
    //-------------
    {
      name: "admin-setup",
      // Match either the setup or spec file so the one-time auth generation runs
      testMatch: /.*admin\.(spec|setup)\.ts/,
    },
    {
      name: "user-setup",
      testMatch: /.*user\.(spec|setup)\.ts/,
    },
    {
      name: "bank-admin-setup",
      testMatch: /.*bank-admin\.setup\.ts/
    },
    //------------
    //TEST PROEJECTS: Use saved auth state
    //-------------
    // Admin tests — uses admin.json auth state
    {
      name: "admin-tests",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/admin.json",
        baseURL: process.env.SAUCEDEMO_URL ?? env.sauceDemoUrl,
      },
      dependencies: ["admin-setup"],
      testMatch: /.*admin.*\.spec\.ts/,
    },
    // User tests — uses user.json auth state
    {
      name: "user-tests",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/user.json",
        baseURL: process.env.SAUCEDEMO_URL ?? env.sauceDemoUrl,
      },
      dependencies: ["user-setup"],
      testMatch: /.*user.*\.spec\.ts/,
    },

    // Login page tests — NO auth (clean state)
    {
      name: "login-tests",
      use: {
        ...devices["Desktop Chrome"],
        // Start with empty state — no cookies, no localStorage
        storageState: { cookies: [], origins: [] },
      },
      testMatch: /.*login.*\.spec\.ts/,
    },

    // Multi-role tests — depend on BOTH setups
    {
      name: "multi-role-tests",
      use: {
        ...devices["Desktop Chrome"],
      },
      dependencies: ["admin-setup", "user-setup"],
      testMatch: /.*multi-role.*\.spec\.ts/,
    },
    // Bank Admin tests — uses bank-admin.json auth state
    {
      name: "bank-admin-tests",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/bank-admin.json",
        baseURL: process.env.PARABANK_URL ?? env.parabankUrl,
      },
      dependencies: ["bank-admin-setup"],
      testMatch: /.*bank-admin.*\.spec\.ts/
    },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "mocking-tests",
      testMatch:
        /.*\/(mock-api-responses|block-resources|modify-responses|network-events)\.spec\.ts/,
      use: {
        browserName: "chromium",
      },
    },
    {
      name: "har-tests",
      testMatch: /.*\/har-replay\.spec\.ts/,
      use: {
        browserName: "chromium",
      },
    },
    {
      name: "api-tests",
      testMatch: /.*\/(users-basic|users-crud|users-validation)\.spec\.ts/,
      use: {
        // API-only tests don't need a browser
      },
    },
    {
      name: "reqres-api",
      use: {
        baseURL: process.env.REQRES_URL ?? env.reqresUrl,
        extraHTTPHeaders: {
          Accept: "application/json",
          "x-api-key":
            process.env.REQRES_API_KEY ??
            "free_user_3E75Ai3rComzXI0NWpSXIL6LG7b",
        },
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "mock-api",
      use: {
        baseURL: process.env.MOCK_API_URL ?? env.mockApiUrl,
        ...devices["Desktop Chrome"],
      },
    },
  ],
});
