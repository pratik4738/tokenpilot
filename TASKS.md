# TokenPilot roadmap

## Verification status

The initial implementation builds successfully. Sixteen unit tests and one local browser test passed. The browser test covers draft persistence and report creation. Three screenshots are in public/images.

Completed work includes the landing page, workload editor, scenario calculations, report chart, local and Supabase storage adapters, intake endpoint, lead forms, share image and CI configuration.

Remaining work includes full three-model-per-provider coverage, benchmark-supported automatic recommendations, provider-specific cache minimums and write costs, automated price notifications, live integration verification, Lighthouse measurements and deployment. The intake budget relies on the documented fixed per-call bound and requires a configured database. IP rate limiting is not implemented. Real interviews, dated work records, public repository and deployment links remain outstanding.

## 1. Foundation
- [ ] Inspect assignment and establish Next.js, TypeScript, styling and test tooling.
- [ ] Define catalog, workload and report types, database schema and API contracts.
- [ ] Configure environment examples and deployment documentation.

## 2. Workload experience
- [ ] Build responsive landing page and analyzer.
- [ ] Add editable workload rows, validation and local drafts.

## 3. Calculation
- [ ] Verify official pricing and document source dates and limitations.
- [ ] Implement deterministic baseline, model comparison, caching, batch, routing and committed capacity.
- [ ] Test stages, multi-workload totals and non-overlapping savings.

## 4. Intake
- [ ] Implement structured AI extraction and editable review.
- [ ] Handle missing values and service failures with manual entry.

## 5. Reporting
- [ ] Build results, charts, explanations and model comparisons.
- [ ] Add persistence, public reports, previews and sharing.

## 6. Leads
- [ ] Integrate Supabase and transactional email.
- [ ] Add lead capture, price alerts and consultation requests.

## 7. Verification
- [ ] Run unit, integration and browser tests.
- [ ] Review accessibility, responsiveness and performance.
- [ ] Run lint, type checking and production build.

## 8. Delivery
- [ ] Complete engineering and product documentation.
- [ ] Configure CI and deployment instructions.
- [ ] Record genuine screenshots, interviews and work logs when available.

## Architecture
Next.js App Router serves the interface and JSON endpoints. A pure TypeScript engine consumes a dated model catalog. Reports retain calculation and pricing snapshots in PostgreSQL. OpenAI extracts workload fields for review. Resend delivers report emails when configured.

## Contracts
POST /api/calculate accepts workloads and returns a deterministic report.
POST /api/analyze-intake accepts a description and returns reviewable fields.
POST /api/reports stores a calculated report.
GET /api/share/[id] returns a public projection.
POST /api/leads and /api/price-alerts accept contact preferences.

## Dependencies
Supabase, OpenAI, Resend and Vercel require external configuration. Local development should remain useful without credentials. Pricing and capability assumptions require periodic verification.
