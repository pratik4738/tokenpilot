create table public.price_alert_subscriptions (
  id uuid primary key,
  email text not null,
  models jsonb not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.price_alert_subscriptions enable row level security;
