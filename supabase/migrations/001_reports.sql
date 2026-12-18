create table public.reports (
  id uuid primary key,
  payload jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;
