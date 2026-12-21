# tihomir-gjurchevski-final-task-PW-Dec2026

Final task: e-commerce shopping flow with Playwright and TypeScript.

App under test: https://automationexercise.com

## Run locally

```bash
npm ci
npx playwright install chromium
npx playwright test --project=automation-exercise
```

- HTML report: `npx playwright show-report`
- Allure results are written to `allure-results/`

## Structure

| Folder / file                       | What is inside                                                                                                 |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `pages/automationExercise/`         | Page objects, all extend `BaseShopPage`                                                                        |
| `fixtures/pages.fixtures.ts`        | Page objects and `shopApi` as fixtures                                                                         |
| `fixtures/authenticatedShopPage.ts` | `shopUser` and `authenticatedShopPage`: registers a new user via the UI and deletes the account after the test |
| `utils/shopApiClient.ts`            | API helper for the products, search and account endpoints                                                      |
| `utils/generateUser.ts`             | `generateUser()` and `generateCard()`, no hardcoded credentials                                                |
| `tests/finalTask.spec.ts`           | TC-SHOP-001 to TC-SHOP-010 with Allure epic, feature, story and severity                                       |
| `.github/workflows/playwright.yml`  | CI: matrix with `automation-exercise`, uploads the Playwright report and `allure-results`                      |

## Notes about the application

- **Search matches name or category.** Searching "dress" also returns "Sleeveless Unicorn Patch Gown - Pink" (category "Dress"). Searching "top" via the API also returns "Little Girls Mr. Panda Shirt" (category "Tops & Shirts"). That is why TC-SHOP-002 and TC-SHOP-007 check the name or the category.
- **Product grid wait.** Opening `/products` does not call `/api/productsList`; the grid comes ready from the server. That is why `ProductsPage.open()` uses `page.waitForResponse('**/products')` instead of `/api/productsList`.
- **Order ID.** The confirmation page does not show an order ID as text. The number is only in the URL (`/payment_done/500`) and in the "Download Invoice" link (`/download_invoice/500`), and it is the order total, not a real ID. TC-SHOP-001 checks the "Download Invoice" link.
- **Google ads** are blocked with `page.route()` in `test.beforeEach`, because they cover buttons and break the cart tests.
- **"Proceed To Checkout"** is an `<a>` without `href`, so it is found by text, not by role.
- - **Flaky tests.** The public site sometimes answers with "under heavy load", returns HTML instead of JSON from the API, or shows a bot check page ("One moment, please...") on CI. Failed tests are retried (1 locally, 2 on CI), so a test can be reported as "flaky": it failed on the first try and passed on the retry. That is the site, not the test code. If a whole CI run fails on the bot page, re-run the job.
