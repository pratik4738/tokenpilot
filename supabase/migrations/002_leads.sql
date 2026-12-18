create table public.leads (
  id uuid primary key,
  report_id uuid not null references public.reports(id),
  email text not null,
  company_name text,
  role text,
  monthly_spend_band text,
  created_at timestamptz not null default now(),
  unique(report_id,email)
);
alter table public.leads enable row level security;
create index leads_report_id_idx on public.leads(report_id);
