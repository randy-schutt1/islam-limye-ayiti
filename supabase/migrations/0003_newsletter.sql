create table if not exists public.newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text,
  created_at timestamptz not null default now()
);

alter table public.newsletter_signups enable row level security;

create policy "newsletter_anon_insert"
  on public.newsletter_signups
  for insert
  with check (true);

create policy "newsletter_admin_read"
  on public.newsletter_signups
  for select
  using (public.is_admin());
