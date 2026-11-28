# Playwright Test Framework

## Install dependencies

```bash
npm ci
```

## Allure integration setup

To add Allure reporting to this framework:

1. Install the Playwright reporter and Allure CLI:

   ```bash
   npm install --save-dev allure-playwright allure
   ```

2. Add the Allure reporter to the `reporter` list in `playwright.config.ts`,
   alongside the existing Playwright reporters:

   ```ts
   reporter: [
     ['list'],
     ['html', { outputFolder: './report/html', open: 'never' }],
     ['allure-playwright'],
   ],
   ```

3. Keep the `allure:generate` and `allure:open` scripts in `package.json` to
   build and view the report.

## Run all tests

Run the complete Playwright suite across the configured Chromium, Firefox, and
WebKit projects. The run writes results for the Playwright HTML report and
Allure to `allure-results/`.

```bash
npm test
```

## Generate and open the Allure report

After the tests finish, generate a fresh Allure report from `allure-results`:

```bash
npm run allure:generate
```

Then serve and open the generated report in your browser:

```bash
npm run allure:open
```

The generated Allure files are stored in `allure-results/` and `allure-report/`;
both directories are excluded from Git. To view the existing Playwright HTML
report instead, run:

```bash
npm run report
```
