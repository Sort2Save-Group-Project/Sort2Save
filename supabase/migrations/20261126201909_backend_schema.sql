-- The category codes are shared with the app. Bin locations and reward offers
create table public.waste_categories (
  code text primary key,
  label text not null
);

create table public.bins (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  address text,
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  is_active boolean not null default true,
  check ((latitude is null) = (longitude is null))
);

create table public.bin_categories (
  bin_id uuid not null references public.bins(id),
  category_code text not null references public.waste_categories(code),
  primary key (bin_id, category_code)
);

create table public.disposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  bin_id uuid not null,
  category_code text not null,
  item_label text,
  created_at timestamptz not null default now(),
  foreign key (bin_id, category_code) references public.bin_categories(bin_id, category_code),
  unique (id, user_id)
);

create table public.rewards (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  subtitle text,
  description text,
  points_cost integer not null check (points_cost > 0),
  section text not null check (section in ('popular', 'bills', 'students')),
  categories text[] not null default '{}',
  image_url text,
  is_active boolean not null default false
);

create table public.reward_redemptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reward_id uuid not null references public.rewards(id),
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

-- The ledger remains the source of truth. Only one credit per disposal and one
alter table public.ecopoints_transactions
  add column reward_redemption_id uuid unique,
  add constraint ecopoints_disposal_owner_fkey
    foreign key (disposal_id, user_id) references public.disposals(id, user_id),
  add constraint ecopoints_redemption_owner_fkey
    foreign key (reward_redemption_id, user_id) references public.reward_redemptions(id, user_id),
  add constraint ecopoints_transaction_source_check check (
    (disposal_id is null or (points > 0 and reward_redemption_id is null))
    and (reward_redemption_id is null or points < 0)
  );

create index bin_categories_category_idx on public.bin_categories (category_code);
create index disposals_bin_category_idx on public.disposals (bin_id, category_code);
create index disposals_user_history_idx on public.disposals (user_id, created_at desc);
create index reward_redemptions_catalog_idx on public.reward_redemptions (reward_id);
create index reward_redemptions_user_history_idx on public.reward_redemptions (user_id, created_at desc);
create index ecopoints_user_history_idx on public.ecopoints_transactions (user_id, created_at desc);

alter table public.waste_categories enable row level security;
alter table public.bins enable row level security;
alter table public.bin_categories enable row level security;
alter table public.disposals enable row level security;
alter table public.rewards enable row level security;
alter table public.reward_redemptions enable row level security;

create policy "read waste categories" on public.waste_categories
  for select to authenticated using (true);
create policy "read active bins" on public.bins
  for select to authenticated using (is_active);
create policy "read categories for visible bins" on public.bin_categories
  for select to authenticated using (exists (
    select 1 from public.bins where bins.id = bin_categories.bin_id and bins.is_active
  ));
create policy "read own disposals" on public.disposals
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "read active rewards" on public.rewards
  for select to authenticated using (is_active);
create policy "read own reward redemptions" on public.reward_redemptions
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "create own profile" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);

-- Make API privileges explicit so the app works with either Supabase default.
-- The mobile app can only write its own profile name. Disposal, point and
-- redemption writes will come from trusted server logic in a later migration.
revoke all on table public.waste_categories, public.bins, public.bin_categories,
  public.disposals, public.rewards, public.reward_redemptions, public.profiles,
  public.ecopoints_transactions from public, anon, authenticated;

grant select on table public.waste_categories, public.bins, public.bin_categories,
  public.disposals, public.rewards, public.reward_redemptions, public.profiles,
  public.ecopoints_transactions to authenticated;
grant insert (id, display_name), update (display_name)
  on table public.profiles to authenticated;

grant select, insert, update, delete on table public.waste_categories, public.bins,
  public.bin_categories, public.disposals, public.rewards, public.reward_redemptions,
  public.profiles, public.ecopoints_transactions to service_role;

-- Respect the ledger's row level security when calculating the balance.
create view public.ecopoints_balances with (security_invoker = true) as
  select user_id, sum(points) as balance
  from public.ecopoints_transactions
  group by user_id;

revoke all on table public.ecopoints_balances from public, anon, authenticated;
grant select on table public.ecopoints_balances to authenticated, service_role;

insert into public.waste_categories (code, label) values
  ('food', 'Food Waste'),
  ('recycling', 'Recycling'),
  ('paper', 'Paper/Card'),
  ('general', 'General');
