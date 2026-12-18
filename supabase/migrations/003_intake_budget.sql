create table public.intake_budget (
  day date primary key,
  reservations integer not null check (reservations between 0 and 100)
);
alter table public.intake_budget enable row level security;
create function public.reserve_intake_budget() returns boolean
language plpgsql security invoker as $$
declare count_reserved integer;
begin
  insert into public.intake_budget(day,reservations)
    values ((now() at time zone 'UTC')::date,1)
    on conflict(day) do update set reservations=intake_budget.reservations+1
      where intake_budget.reservations<100
    returning reservations into count_reserved;
  return count_reserved is not null;
end;
$$;
revoke all on function public.reserve_intake_budget() from public;
grant execute on function public.reserve_intake_budget() to service_role;
