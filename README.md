# TokenPilot

TokenPilot helps engineering teams estimate LLM API expenditure and explore model, caching, batch and routing scenarios. Reports show the assumptions behind each estimate.

## Quick start
Install Node.js 22 and run `npm ci`, then `npm run dev`. Open http://localhost:3000.

## Features
- Multiple workloads with local drafts and editable prices
- Optional plain-English extraction with review
- Deterministic scenario calculations and shareable reports
- Supabase persistence and optional Resend report emails

## Configuration
Copy .env.example to .env.local. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for durable storage. Apply the SQL files in supabase/migrations in order. Set OPENAI_API_KEY for intake and RESEND_API_KEY, REPORT_EMAIL_FROM and APP_URL for email. Without Supabase, local files are used for reports and contacts. This fallback is for local development only. Intake requires the database budget ledger.

## Checks
Run `npm test`, `npm run typecheck`, `npm run lint` and `npm run build`.

## Deploy
Import the repository into Vercel, configure the environment variables, apply the migrations and deploy. Set APP_URL to the deployed origin. A live deployment has not been verified.

## Screenshots and links
![Landing page](public/images/landing.png)

![Workload analyzer](public/images/analyzer.png)

![Example report](public/images/report.png)

Screenshots were captured during the local browser test. Demo video and deployed URL are pending.

## Decisions
1. Pure calculation functions make estimates reproducible and testable.
2. Editable list prices accommodate negotiated rates.
3. Local drafts reduce friction before report creation.
4. PostgreSQL provides durable reports across server instances.
5. Fixed budget reservations favor conservative spending over maximum intake throughput.

