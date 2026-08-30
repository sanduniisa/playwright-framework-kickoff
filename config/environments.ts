// Per-environment URL map used by playwright.config.ts.
//
// HOW TO ADD/EDIT AN ENVIRONMENT:
//   1. Add or edit a key below (dev/qa/stg/prod, or a new name of your choice).
//   2. Set TEST_ENV=<key> locally (.env) or in the CI workflow to select it.
//   3. Individual *_URL env vars (SAUCEDEMO_URL, PARABANK_URL, etc.) always
//      win over the map, so you can still override a single app on top of
//      whichever environment is selected.
//
// HOW TO ADD A NEW APPLICATION/URL:
//   1. Add a new field to the Environment interface below.
//   2. Add the value for it under each existing environment entry.
//   3. Read it in playwright.config.ts the same way the others are read:
//      process.env.MY_APP_URL ?? environments[testEnv].myApp

export interface Environment {
  sauceDemoUrl: string;
  parabankUrl: string;
  reqresUrl: string;
  mockApiUrl: string;
}

export const environments: Record<string, Environment> = {
  dev: {
    sauceDemoUrl: "https://www.saucedemo.com",
    parabankUrl: "https://parabank.parasoft.com/parabank",
    reqresUrl: "https://reqres.in",
    mockApiUrl: "https://demo.playwright.dev/api-mocking",
  },
  qa: {
    sauceDemoUrl: "https://www.saucedemo.com",
    parabankUrl: "https://parabank.parasoft.com/parabank",
    reqresUrl: "https://reqres.in",
    mockApiUrl: "https://demo.playwright.dev/api-mocking",
  },
  stg: {
    sauceDemoUrl: "https://www.saucedemo.com",
    parabankUrl: "https://parabank.parasoft.com/parabank",
    reqresUrl: "https://reqres.in",
    mockApiUrl: "https://demo.playwright.dev/api-mocking",
  },
  prod: {
    sauceDemoUrl: "https://www.saucedemo.com",
    parabankUrl: "https://parabank.parasoft.com/parabank",
    reqresUrl: "https://reqres.in",
    mockApiUrl: "https://demo.playwright.dev/api-mocking",
  },
};

// Falls back to "dev" if TEST_ENV is unset or not a recognized key.
export function resolveEnvironment(testEnv: string | undefined): Environment {
  return environments[testEnv ?? ""] ?? environments.dev;
}
