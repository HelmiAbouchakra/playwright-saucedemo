# Sauce Demo: Playwright end-to-end test suite

![Playwright tests](https://github.com/HelmiAbouchakra/playwright-saucedemo/actions/workflows/playwright.yml/badge.svg)

End-to-end tests for [Sauce Demo](https://www.saucedemo.com), a public practice e-commerce store, written with **Playwright** and **TypeScript**. The suite covers login, the product list, the cart and the full checkout flow, and runs in **GitHub Actions** on every push and pull request.

Built by **Helmi Abou Chakra**, QA automation engineer · [LinkedIn](https://www.linkedin.com/in/helmi-abou-chakra) · [GitHub](https://github.com/HelmiAbouchakra)

## What is tested

| Area | Scenarios |
|---|---|
| **Login** | valid login · locked-out user · wrong password · required-field validation · protected pages redirect to login · logout |
| **Product list** | sort A→Z / Z→A · sort by price · add/remove updates the cart badge · cart survives a reload · every product has a unique image |
| **Cart** | added products appear · remove from cart · continue shopping keeps the cart |
| **Checkout** | required fields (data-driven) · subtotal, tax and total add up · full purchase completes and empties the cart |
| **Known bugs** | `problem_user` sees the same image for every product, recorded as an expected failure with a `bug` annotation |

The tests run on **Chromium, Firefox and a mobile Chrome (Pixel 7) viewport**.

## How it is built

- **Page Object Model:** each page (`pages/`) owns its locators and actions, so a UI change is fixed in one place.
- **Custom fixtures:** `fixtures/test.ts` injects page objects and a `loggedIn` fixture, keeping tests short and readable.
- **Stable locators:** uses the app's `data-test` attributes via `getByTestId` and Playwright's auto-waiting. No `sleep()` or hard-coded waits.
- **Data-driven tests:** validation cases are generated from small data tables.
- **Debuggable failures:** screenshots, videos and traces are captured on failure; the HTML report is uploaded as a CI artifact.
- **CI:** GitHub Actions type-checks the code, installs browsers, runs the suite and uploads the report.

```
├── .github/workflows/playwright.yml   # CI pipeline
├── data/users.ts                      # demo accounts and customer data
├── fixtures/test.ts                   # custom fixtures (page objects, loggedIn)
├── pages/                             # page objects
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                             # specs
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
└── playwright.config.ts
```

## Run it locally

Requires Node.js 18 or later.

```bash
npm install
npx playwright install
npm test                 # all browsers
npm run test:chromium    # Chromium only
npm run test:headed      # watch the browser
npm run report           # open the HTML report
```

## Need tests like these for your app?

I write Playwright test suites and CI pipelines for web apps. Contact me on [LinkedIn](https://www.linkedin.com/in/helmi-abou-chakra).
