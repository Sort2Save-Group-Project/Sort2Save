insert into public.waste_categories (code, label) values ('liquid', 'Liquid Waste')
on conflict (code) do nothing;

create table public.disposal_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  category_code text references public.waste_categories(code),
  item_label text check (char_length(item_label) between 1 and 80),
  check ((category_code is null) = (item_label is null)),
  check (category_code in ('recycling', 'general', 'liquid', 'food'))
);

create index disposal_attempts_user_time_idx on public.disposal_attempts (user_id, created_at desc);
create index disposal_attempts_category_idx on public.disposal_attempts (category_code);

create table public.demo_bin_qr_codes (
  token uuid primary key,
  bin_id uuid not null,
  category_code text not null check (category_code in ('recycling', 'general', 'liquid', 'food')),
  foreign key (bin_id, category_code) references public.bin_categories(bin_id, category_code),
  unique (bin_id, category_code)
);

alter table public.disposal_attempts enable row level security;
alter table public.demo_bin_qr_codes enable row level security;
revoke all on table public.disposal_attempts, public.demo_bin_qr_codes from public, anon, authenticated;
grant select, insert, update on public.disposal_attempts to service_role;
grant select on public.demo_bin_qr_codes to service_role;

-- QR payloads match the printable cards in docs/demo-bin-cards.html.
-- These bins have no coordinates because they only exist for the demo.
insert into public.bins (id, name) values
  ('181af731-31a7-47eb-9cdd-99213281a8f5', 'Demo Recyclables Bin'),
  ('0d60e47f-c170-4f09-acf5-40db8f2a31c2', 'Demo General Waste Bin'),
  ('1f98c1f8-f629-4e25-9ec3-1ca22601ccd8', 'Demo Liquid Waste Bin'),
  ('ef50df10-a541-4a13-b3db-40c1a3866d2b', 'Demo Food Waste Bin');

insert into public.bin_categories (bin_id, category_code) values
  ('181af731-31a7-47eb-9cdd-99213281a8f5', 'recycling'),
  ('0d60e47f-c170-4f09-acf5-40db8f2a31c2', 'general'),
  ('1f98c1f8-f629-4e25-9ec3-1ca22601ccd8', 'liquid'),
  ('ef50df10-a541-4a13-b3db-40c1a3866d2b', 'food');

insert into public.demo_bin_qr_codes (token, bin_id, category_code) values
  ('c0acddb0-1cac-4ded-960c-96a67865244c', '181af731-31a7-47eb-9cdd-99213281a8f5', 'recycling'),
  ('3ed8bffe-a2d7-4de0-9cf0-dfa661b1e6ce', '0d60e47f-c170-4f09-acf5-40db8f2a31c2', 'general'),
  ('613d3993-aab1-44bc-af8e-4b15d39799b7', '1f98c1f8-f629-4e25-9ec3-1ca22601ccd8', 'liquid'),
  ('d82d6895-eb4d-4b34-a2ea-e774c617e31d', 'ef50df10-a541-4a13-b3db-40c1a3866d2b', 'food');

-- A reservation counts even if the model rejects the photo or fails. The
-- transaction lock keeps simultaneous uploads from exceeding the account limit.
create function public.reserve_disposal_attempt(p_user_id uuid)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  attempt_id uuid;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('sort2save-classify:' || p_user_id::text, 0));
  if (select count(*) from public.disposal_attempts where user_id = p_user_id
      and created_at > now() - interval '1 hour') >= 12 then
    return null;
  end if;

  insert into public.disposal_attempts (user_id) values (p_user_id)
  returning id into attempt_id;
  return attempt_id;
end;
$$;

create function public.verify_disposal_qr(p_user_id uuid, p_attempt_id uuid, p_token uuid)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  attempt public.disposal_attempts%rowtype;
  scanned public.demo_bin_qr_codes%rowtype;
  receipt jsonb;
  award constant integer := 10;
begin
  -- Serialize scans of the same attempt, including network retries.
  select * into attempt from public.disposal_attempts
  where id = p_attempt_id and user_id = p_user_id and category_code is not null
  for update;
  if not found then
    return jsonb_build_object('status', 'expired');
  end if;

  select * into scanned from public.demo_bin_qr_codes where token = p_token;
  if not found then
    return jsonb_build_object('status', 'invalid_qr');
  end if;
  if scanned.category_code <> attempt.category_code then
    return jsonb_build_object('status', 'wrong_bin');
  end if;

  if not exists (select 1 from public.disposals where id = attempt.id) then
    if attempt.created_at <= now() - interval '15 minutes' then
      return jsonb_build_object('status', 'expired');
    end if;
    if not exists (select 1 from public.bins where id = scanned.bin_id and is_active) then
      return jsonb_build_object('status', 'invalid_qr');
    end if;

    insert into public.disposals (id, user_id, bin_id, category_code, item_label)
    values (attempt.id, attempt.user_id, scanned.bin_id, attempt.category_code, attempt.item_label);

    insert into public.ecopoints_transactions (user_id, disposal_id, points)
    values (attempt.user_id, attempt.id, award);
  end if;

  -- Return the same receipt if a request is retried after the insert committed.
  select jsonb_build_object(
    'status', 'confirmed', 'disposalId', d.id, 'pointsEarned', t.points,
    'wasteItem', d.item_label, 'category', c.label,
    'binLocation', b.name, 'createdAt', d.created_at
  ) into strict receipt
  from public.disposals d
  join public.ecopoints_transactions t on t.disposal_id = d.id
  join public.waste_categories c on c.code = d.category_code
  join public.bins b on b.id = d.bin_id
  where d.id = attempt.id and d.user_id = p_user_id;

  return receipt;
end;
$$;

revoke execute on function public.reserve_disposal_attempt(uuid) from public, anon, authenticated;
revoke execute on function public.verify_disposal_qr(uuid, uuid, uuid) from public, anon, authenticated;
grant execute on function public.reserve_disposal_attempt(uuid) to service_role;
grant execute on function public.verify_disposal_qr(uuid, uuid, uuid) to service_role;
