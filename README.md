# Playwright Automation Framework

[![Playwright Tests](https://github.com/sunilghatul/playwright-automation-cicd/actions/workflows/playwright.yml/badge.svg)](https://github.com/sunilghatul/playwright-automation-cicd/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-1.60-2EAD33?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%3E%3D20.12-339933?logo=node.js&logoColor=white)

This is a UI test automation framework built with **Playwright** and **TypeScript**. It includes Page Objects, custom fixtures, data-driven tests, API-assisted setup, and a GitHub Actions pipeline. Tests run in Chromium, Firefox and WebKit locally; CI runs Chromium.

Each browser runs **114 tests**:
- **80 tests** cover the [OpenCart demo store](https://naveenautomationlabs.com/opencart/): registration, login, search, cart and the home page, with both positive and negative cases.
- **34 tests** cover public practice sites. They exercise Playwright features such as frames, shadow DOM, popups, dialogs, drag and drop, file upload and visual checks.

---

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Running tests](#running-tests)
- [Project structure](#project-structure)
- [Framework design](#framework-design)
- [Writing a new test](#writing-a-new-test)
- [Tags](#tags)
- [Configuration](#configuration)
- [CI pipeline](#ci-pipeline)
- [Reports and debugging](#reports-and-debugging)

---

## Tech stack

| Area | Tool |
|---|---|
| Test runner | [@playwright/test](https://playwright.dev) 1.60 |
| Language | TypeScript (strict, path aliases) |
| Test data | JSON, CSV (`csv-parse`) and generated data (`@faker-js/faker`) |
| Config | `.env` loaded with Node's built-in `process.loadEnvFile` (no extra package) |
| CI | GitHub Actions: typecheck, then a browser matrix (Chromium) and an HTML report |

## Getting started

**Prerequisites:** Node.js 20.12 or newer.

```bash
git clone https://github.com/sunilghatul/playwright-automation-cicd.git
cd playwright-automation-cicd

npm ci
npx playwright install --with-deps

cp .env.example .env        # optional: defaults already work
npm run test:internal
```

## Running tests

| Command | What it runs |
|---|---|
| `npm test` | Everything, in all three browsers |
| `npm run test:internal` | OpenCart tests only (no third-party sites). This is what CI runs on every push. |
| `npm run test:external` | Tests against third-party practice sites only |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run test:regression` | Tests tagged `@regression` |
| `npm run test:chromium` / `test:firefox` / `test:webkit` | A single browser |
| `npm run test:headed` | Opens a visible browser window |
| `npm run test:ui` | Playwright UI mode (watch, time-travel debugging) |
| `npm run test:debug` | Playwright Inspector, step by step |
| `npm run report` | Opens the last HTML report |
| `npm run typecheck` | `tsc --noEmit` over the whole project |

Any Playwright CLI flag can be added after `--`:

```bash
npm run test:chromium -- tests/functional/login.spec.ts
npm run test:internal -- --grep "@negative" --project=firefox
```

## Project structure

```
├── .github/workflows/
│   └── playwright.yml      CI pipeline
├── config/
│   └── env.ts              One typed ENV object for URLs, flags and credentials
├── data/                   Test data, kept out of the specs
│   ├── opencart.json       Titles, messages, menu items and invalid inputs for the store
│   ├── practiceSites.json  URLs and expected values for the practice sites
│   ├── login.json          Data sets for the data-driven tests
│   ├── register.csv
│   ├── register.json
│   └── files/              Files used by the upload tests
├── fixtures/
│   └── baseTest.ts         Extended `test` that injects page objects
├── pages/                  Page Object Model
│   ├── BasePage.ts         Shared navigation and dialog helpers
│   ├── StorePage.ts        OpenCart layout: header, footer, alerts, account menu
│   ├── components/         Header, Footer
│   ├── HomePage.ts, LoginPage.ts, RegisterPage.ts, CartPage.ts, ...
│   └── practice/           One page object per practice site
├── utils/
│   ├── Elementutil.ts      Wrapper around common element actions
│   ├── accountApi.ts       Creates accounts over HTTP for test setup
│   ├── testData.ts         Faker-based user builder and unique emails
│   ├── dataReader.ts       readJson / readCsv
│   └── dateUtils.ts
├── tests/
│   ├── functional/         OpenCart business flows (positive and negative)
│   ├── basics/             describe, hooks, retries, serial mode, skip/fixme/fail, waits
│   ├── assertions/         Hard and soft assertions
│   ├── locators/           Locator strategies, filtering, lists of elements
│   ├── interactions/       Keyboard, mouse, double-click, drag and drop, scroll
│   ├── forms/              Dropdowns, file upload, multi-field forms
│   ├── frames/             Framesets, nested iframes, shadow DOM
│   ├── windows/            Popups and multiple tabs
│   ├── dialogs/            alert / confirm / prompt and HTTP basic auth
│   ├── tables/             Static and dynamic web tables
│   ├── visual/             Screenshots, CSS checks, pseudo-elements, SVG, video
│   ├── data-driven/        Parameterised tests from arrays, CSV, JSON and Faker
│   ├── ui/                 Browser contexts, navigation, pagination, date picker
│   └── utils/              Tests for Elementutil
├── js-basics/              Plain JavaScript warm-up exercises (not Playwright tests)
├── playwright.config.ts
└── tsconfig.json
```

## Framework design

### Page objects

Every page object holds its locators and the actions for that page. Specs never contain raw selectors.

```ts
export class LoginPage extends StorePage {
  protected readonly path = 'index.php?route=account/login';

  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.email = page.locator('#input-email');
    this.password = page.locator('#input-password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async login(email: string, password: string): Promise<void> {
    await this.ele.fill(this.email, email);
    await this.ele.fill(this.password, password);
    await this.ele.click(this.loginButton);
  }
}
```

- **`BasePage`** provides `open()`, which goes to the page's `path` relative to `baseURL`, plus shared helpers such as dialog handling.
- **`StorePage`** adds the OpenCart header, footer and account menu, so every store page gets them for free.
- **Components** (`Header`, `Footer`) model the parts that repeat across pages.

### Fixtures

[`fixtures/baseTest.ts`](fixtures/baseTest.ts) extends Playwright's `test` so page objects are created for you. Specs import `test` and `expect` from there:

```ts
import { test, expect } from '@fixtures/baseTest';

test('logs in with valid credentials', async ({ loginPage, accountPage }) => {
  await loginPage.open();
  await loginPage.login(user.email, user.password);
  await expect(accountPage.sectionHeadings.first()).toHaveText(headings.myAccount);
});
```

### Test data

- **Static values** live in `data/*.json` and are imported through the `@data` alias: expected titles, error messages, product names and invalid inputs.
- **Unique users** come from `generateUser()` in [`utils/testData.ts`](utils/testData.ts), which uses Faker plus a timestamped email, so tests never collide on the shared demo site.
- **Data-driven tests** loop over JSON or CSV rows and create one test per row.

### API-assisted setup

Tests that need an existing account create it over HTTP with [`registerAccountViaApi`](utils/accountApi.ts) in `beforeAll` instead of clicking through the registration form. This keeps the login tests fast and independent of the registration UI.

### Path aliases

| Alias | Folder |
|---|---|
| `@config/*` | `config/` |
| `@pages/*` | `pages/` |
| `@fixtures/*` | `fixtures/` |
| `@utils/*` | `utils/` |
| `@data/*` | `data/` |

## Writing a new test

1. **Add a page object** under `pages/` (or `pages/practice/` for a practice site). Set `path` and declare its locators in the constructor.
2. **Register it** as a fixture in `fixtures/baseTest.ts`.
3. **Put expected values** in the matching `data/*.json` file.
4. **Write the spec** in the right `tests/` folder. Import `test` and `expect` from `@fixtures/baseTest`, and tag the test:

   ```ts
   test('rejects an empty search', { tag: ['@negative'] }, async ({ homePage, searchResultsPage }) => { ... });
   ```

5. **Check it:** run `npm run typecheck`, then run the new spec in all three browsers.

## Tags

| Tag | Meaning |
|---|---|
| `@smoke` | Core happy paths. Quick confidence check. |
| `@regression` | The broader functional set |
| `@positive` / `@negative` | Valid-input and invalid-input cases |
| `@external` | Uses a third-party practice site that can change or go offline without notice. Left out of CI on push. |

## Configuration

Settings come from environment variables. For local runs, put them in a `.env` file (see [`.env.example`](.env.example)). `.env` is gitignored.

| Variable | Default | Purpose |
|---|---|---|
| `BASE_URL` | `https://naveenautomationlabs.com/opencart/` | The application under test (keep the trailing slash) |
| `HEADLESS` | `true` | Set to `false` to watch the browser |
| `RETRIES` | `0` (CI sets `1`) | Retries for a failing test |
| `CRM_USERNAME`, `CRM_PASSWORD` | empty | FreeCRM demo login. The CRM test skips when these are empty. |

Other key settings in [`playwright.config.ts`](playwright.config.ts):

| Setting | Value |
|---|---|
| Timeouts | 35 s per test, 10 s per action, 15 s per navigation, 5 s per `expect` |
| Workers | 3 locally, 1 in CI (the demo sites are shared and rate-limited) |
| Traces, videos, screenshots | Kept only for failed tests |
| `forbidOnly` | On in CI, so a stray `test.only` fails the build |

## CI pipeline

The workflow is in [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml).

```
typecheck ──► tests (chromium) ──► HTML report
```

| Trigger | Suite |
|---|---|
| Push or pull request to `main` | `internal` (OpenCart only) |
| Nightly, 00:30 UTC | `all` |
| Manual ("Run workflow") | Your choice: `internal`, `external` or `all` |

CI runs Chromium only, to keep runs short. To add Firefox and WebKit, extend `matrix.browser` in the workflow; the report job already merges any number of browsers.

The pipeline also:
- Caches npm packages and Playwright browsers.
- Cancels a run still in progress when a new commit is pushed to the same branch.
- Keeps running the other browsers when one fails (once more than one is in the matrix).
- Uploads traces and videos of failed tests.

To run the CRM test in CI, add `CRM_USERNAME` and `CRM_PASSWORD` as repository secrets.

## Reports and debugging

- **Locally:** run `npm run report` after a run to open the HTML report. For a failed test it shows the screenshot, video and trace.
- **In CI:** open the workflow run and download the **`playwright-report`** artifact. It merges the results of every browser in the matrix into one report. Unzip it and run:

  ```bash
  npx playwright show-report playwright-report
  ```

- **Trace viewer:** `npx playwright show-trace test-results/<test>/trace.zip` replays a failed test step by step, with DOM snapshots, network calls and console output.

---

> The applications used here are public demo and practice sites. Tests tagged `@external` depend on sites outside this project's control, so they are kept separate from the CI gate on push.
