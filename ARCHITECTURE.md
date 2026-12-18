# Architecture

```
Browser -> Next.js pages -> JSON routes -> TypeScript cost engine
                         -> Supabase reports and leads
                         -> OpenAI extraction -> editable review
                         -> Resend report email
```

Next.js combines server-rendered pages with interactive forms. The calculation engine receives explicit prices and volumes. It partitions batch traffic from cached traffic, evaluates an approved alternative on the selected share, and applies the illustrative capacity discount to remaining spend. Cache write charges, minimums and provider-specific eligibility require separate validation.

Reports are saved with their calculated result and input prices. Public pages contain workload data and estimates. Avoid entering personal information in workload names.

Intake uses a bounded description and output. A database reservation limits requests to 100 per UTC day. The intended upper reservation is $0.05 per call based on the configured model and token limits. Recheck model prices and token bounds before deployment. Failed requests retain reservations.

At 10,000 reports per day, use database pooling, queue email delivery, monitor database growth, cache catalog data and load-test report reads. The local filesystem fallback is unsuitable for serverless production.

The stack keeps UI, calculations and persistence in one project. Provider-specific quality benchmarking and pricing coverage remain incomplete.

