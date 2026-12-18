# Tests

Run `npm test` locally.

- tests/cost-engine.test.ts covers baseline pricing, caching, batch, capacity, non-overlap, multi-workload totals, zero traffic, replacement and routing.
- tests/validation.test.ts covers complete workloads, percentage bounds and empty reports.

Run `npm run typecheck` and `npm run lint` for static checks.

The validation suite also checks structured intake, numeric type errors, missing fields and null values. Run `npx playwright install chromium` followed by `npx playwright test` for the browser flow in tests/e2e/workload.e2e.ts. It creates a report and captures the three README screenshots.

