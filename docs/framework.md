# Playwright Page Object Model Framework

## Structure

- `pages/` contains page objects and page-level interactions.
- `pages/BasePage.ts` provides shared browser-page access and navigation to page objects.
- `pages/PageManager.ts` constructs and exposes the page objects for a test.
- `fixture/` creates one page manager per Playwright test and injects it through the fixture.
- `test/` contains the executable test specifications.
- `test-data/` stores reusable users and product data.
- `utils/` contains small shared helpers used by page objects.
- `report/` receives Playwright test results and the HTML report.
- `docs/` contains framework documentation.
- `specs/` contains test plans, including [the Sauce Demo cart and checkout plan](../specs/cart-and-checkout-plan.md).
- `.github/agents/` contains Copilot agents, including the POM-aware dummy booking test generator.

Each page object extends `BasePage`. Tests receive `pageManager` from
`fixture/test.fixture.ts` and access page objects through it, for example
`pageManager.loginPage` or `pageManager.inventoryPage`.

## Run tests

```powershell
npm test
npm run test:chromium
npm run report
```

Tests use the `standard_user` account from `test-data/users.ts`. Keep selectors and
browser interactions in page objects; use the page manager in tests to access them.

## Copilot test generation

Select `dummy-booking-test-generator` in the Copilot agent picker to generate a requested scenario from
[`specs/dummy-booking-test-plan.md`](../specs/dummy-booking-test-plan.md). The agent writes tests under
`test/dummy-booking/`, uses `pageManager` and page objects, and runs each generated test in Chromium.
The existing Playwright MCP server is configured in `.vscode/mcp.json`.
