-- Existing Sort2Save migration, recorded in the repository for fresh databases.
-- This version is already applied to the hosted Sort2Save project.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 50),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "read own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

create policy "update own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create table public.ecopoints_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  disposal_id uuid unique,
  points int not null,
  created_at timestamptz not null default now()
);

alter table public.ecopoints_transactions enable row level security;

create policy "read own points" on public.ecopoints_transactions
  for select to authenticated using ((select auth.uid()) = user_id);
