-- Printed passport tokens, the public /p/ seal, guardian claim, session attendance with clips, stall cameras.
-- LIVE operations project (tgwadczrfbljnepoaqtb). Written 30 Nov 2026. NOT APPLIED ANYWHERE. Re-runnable and atomic.
-- Rollback: supabase/live/rollback/20261130002000_passport_tokens_rollback.sql. Replica test: tests/run.sh (stage 90_passport).
--
-- NEEDS FIRST: 20261023001000_website_layer.sql (consume_rate_limit, app_private.audit) and
-- 20261104001400_registration_admissions.sql (app_private.is_super_admin, guardian_children). This file refuses without them.
--
-- ORDER ON LIVE (read before applying):
--   * Apply 20261117001800_authenticated_read_hardening.sql (and the 20261023001200 anon hardening it needs) BEFORE this
--     file. Until 001800 is applied every signed-in account can read equine_fleet.stall_cctv_rtsp_url, so the per-family
--     rule on public.stall_cameras below would protect nothing. This file never reads that column.
--   * Both 001200 and 001800 refuse to run when public.school_hubs has a column they do not list. This file adds
--     school_hubs.city_code, so once it is applied, 001200 / 001800 must have city_code added to their column lists (city
--     codes are not sensitive) or be applied before it. Rolling this file back removes city_code again.
--   * Roll this file back BEFORE rolling back 001400 (its policies use app_private.is_super_admin()).
--
-- What it adds (no existing table, policy, function or trigger is changed; one nullable column is added to school_hubs):
--   school_hubs.city_code      three capital letters (HYD, BLR ...), nullable; the generator's default city for a hub.
--   passport_tokens            one row per printed QR passport card. Codes: BSAH-<CITY>-<YY>-XXXXXX (cadet) and
--                              BSAH-DEMO-<YY>-XXXX (demo cards, never claimable).
--   app_private.generate_passport_tokens(...)  mints a batch (SUPER_ADMIN, service role or the owner only).
--   public.passport_token_status(code)        what the public /p/<code> page may show (anon, rate limited).
--   public.claim_passport(...)                a signed-in guardian claims an unclaimed card for their child.
--   session_attendance         an instructor's attendance log for a cadet of their own hub, with an optional clip.
--   storage bucket session-clips  private, 8 MB, MP4 only, path cadets/<cadet_uuid>/sessions/<uuid>.mp4.
--   stall_cameras              one camera per horse; a family sees only the camera of their own child's horse.
-- Anonymous visitors get no table access at all; the /p/ page goes through passport_token_status only.
-- No school is named in this file: hubs are referred to by slug or codename only.
--
-- CODE ALPHABET: 31 characters, ABCDEFGHJKMNPQRSTUVWXYZ23456789. It leaves out 0, O, 1, I and L, which are easy to misread
-- on a printed card. The founder's written set was ABCDEFGHJKLMNPQRSTUVWXYZ23456789, which still contains L although the
-- same note says L is excluded; L is treated as a typo and is NOT in the alphabet (check constraint and generator agree).

begin;
set local lock_timeout = '5s';

-- ------------------------------------------------------------------ preconditions
do $$
begin
  if to_regprocedure('public.consume_rate_limit(text,integer,integer)') is null
     or to_regprocedure('app_private.audit(text,text,text,jsonb)') is null then
    raise exception 'apply 20261023001000_website_layer.sql first (public.consume_rate_limit / app_private.audit missing)';
  end if;
  if to_regprocedure('app_private.is_super_admin()') is null or to_regclass('public.guardian_children') is null then
    raise exception 'apply 20261104001400_registration_admissions.sql first (app_private.is_super_admin / guardian_children missing)';
  end if;
  if to_regprocedure('public.current_role_name()') is null or to_regprocedure('public.current_hub_id()') is null then
    raise exception 'public.current_role_name() / current_hub_id() missing: this is not the operations schema this file targets';
  end if;
end $$;

-- ------------------------------------------------------------------ school_hubs.city_code
alter table public.school_hubs add column if not exists city_code text;
alter table public.school_hubs
  drop constraint if exists school_hubs_city_code_format,
  add constraint school_hubs_city_code_format check (city_code ~ '^[A-Z]{3}$');
comment on column public.school_hubs.city_code is
  'Three-letter city code used in passport token codes (BSAH-<CITY>-<YY>-XXXXXX). Added by 20261130002000.';

-- ------------------------------------------------------------------ passport tokens
create table if not exists public.passport_tokens (
  id uuid primary key default gen_random_uuid(),
  token_code text not null unique,
  kind text not null default 'CADET',
  batch_code text not null,
  status text not null default 'UNCLAIMED',
  school_hub_id uuid references public.school_hubs (id),
  -- deleting the cadet (e.g. the guardian's account is deleted) deletes the token: the public seal must vanish with the child
  cadet_id uuid unique references public.cadets (id) on delete cascade,
  assigned_horse_id uuid references public.equine_fleet (id) on delete set null,
  claimed_at timestamptz,
  created_at timestamptz not null default now(),
  -- 31-character alphabet without 0 O 1 I L (see the header)
  constraint passport_tokens_code_format check (token_code ~
    '^BSAH-(DEMO-[0-9]{2}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}|[A-Z]{3}-[0-9]{2}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})$'),
  constraint passport_tokens_kind_check check (kind in ('CADET', 'DEMO')),
  constraint passport_tokens_kind_matches_code check ((kind = 'DEMO') = (token_code like 'BSAH-DEMO-%')),
  constraint passport_tokens_status_check check (status in ('UNCLAIMED', 'CLAIMED', 'REVOKED')),
  constraint passport_tokens_batch_format check (batch_code ~ '^[A-Za-z0-9_-]{1,40}$'),
  constraint passport_tokens_demo_never_claimed check (kind <> 'DEMO' or status <> 'CLAIMED'),
  constraint passport_tokens_claimed_has_cadet check (status <> 'CLAIMED' or (cadet_id is not null and claimed_at is not null)),
  constraint passport_tokens_unclaimed_is_empty check (status <> 'UNCLAIMED' or (cadet_id is null and claimed_at is null))
);
create index if not exists passport_tokens_hub_idx on public.passport_tokens (school_hub_id);
create index if not exists passport_tokens_batch_idx on public.passport_tokens (batch_code);
comment on table public.passport_tokens is
  'Printed QR passport cards (20261130002000). Minted by app_private.generate_passport_tokens, claimed through public.claim_passport.';

alter table public.passport_tokens enable row level security;
revoke all on public.passport_tokens from anon, authenticated;
grant select, insert, update, delete on public.passport_tokens to authenticated;
drop policy if exists passport_tokens_super_admin_all on public.passport_tokens;
create policy passport_tokens_super_admin_all on public.passport_tokens for all to authenticated
  using ((select app_private.is_super_admin())) with check ((select app_private.is_super_admin()));
drop policy if exists passport_tokens_hub_staff_read on public.passport_tokens;
create policy passport_tokens_hub_staff_read on public.passport_tokens for select to authenticated
  using ((select public.current_role_name()) in ('INSTRUCTOR', 'SCHOOL_ADMIN') and school_hub_id = (select public.current_hub_id()));
drop policy if exists passport_tokens_parent_read on public.passport_tokens;
create policy passport_tokens_parent_read on public.passport_tokens for select to authenticated
  using (cadet_id in (select c.id from public.cadets c where c.parent_id = (select auth.uid())));

-- ------------------------------------------------------------------ helpers (owner only)
-- Uniform draw from the 31-character alphabet. Randomness comes from gen_random_uuid(), which PostgreSQL fills from its
-- cryptographic source (pg_strong_random); pgcrypto's gen_random_bytes is not needed (the replica stub has no pgcrypto).
-- Bytes 6 and 8 of a v4 UUID carry fixed version/variant bits and are skipped; bytes >= 248 (= 8 x 31) are rejected so
-- that byte % 31 is unbiased.
create or replace function app_private.passport_random_chars(p_len integer) returns text
language plpgsql volatile set search_path = '' as $$
declare
  c_alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_out text := '';
  v_bytes bytea;
  v_byte integer;
  i integer;
begin
  if p_len is null or p_len not between 1 and 32 then raise exception 'invalid length' using errcode = '22023'; end if;
  while char_length(v_out) < p_len loop
    v_bytes := uuid_send(gen_random_uuid());
    for i in 0..15 loop
      continue when i in (6, 8);
      v_byte := get_byte(v_bytes, i);
      continue when v_byte >= 248;
      v_out := v_out || substr(c_alphabet, v_byte % 31 + 1, 1);
      exit when char_length(v_out) = p_len;
    end loop;
  end loop;
  return v_out;
end $$;

-- Who is calling, for rate limiting: the client address PostgREST passes in (cf-connecting-ip, else the first
-- x-forwarded-for hop; IPv6 grouped per /64), or 'shared' when there is none. Same rules as 20261023001200.
create or replace function app_private.passport_client_key() returns text
language plpgsql stable set search_path = '' as $$
declare v_headers jsonb; v_addr text; v_ip inet;
begin
  begin
    v_headers := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then
    v_headers := null;
  end;
  v_addr := coalesce(nullif(btrim(v_headers ->> 'cf-connecting-ip'), ''),
                     nullif(btrim(split_part(v_headers ->> 'x-forwarded-for', ',', 1)), ''));
  if v_addr ~ '^[0-9A-Fa-f:.]{2,45}$' then
    begin
      v_ip := v_addr::inet;
    exception when others then
      v_ip := null;
    end;
  end if;
  if v_ip is null then return 'shared'; end if;
  if family(v_ip) = 6 and not v_ip <<= '::ffff:0.0.0.0/96'::inet then return network(set_masklen(v_ip, 64))::text; end if;
  return host(v_ip);
end $$;

-- Secret salt for the passport rate-limit buckets: with guessable bucket names anybody could pre-exhaust another client's
-- quota through the public consume_rate_limit RPC. Replacing the salt resets the counters.
create table if not exists app_private.passport_rate_salt (
  id boolean primary key default true check (id),
  salt text not null check (length(salt) >= 32)
);
alter table app_private.passport_rate_salt enable row level security; -- no policies: only the owner reads it
revoke all on app_private.passport_rate_salt from public, anon, authenticated;
insert into app_private.passport_rate_salt (salt)
values (encode(sha256(convert_to(gen_random_uuid()::text || gen_random_uuid()::text || clock_timestamp()::text, 'UTF8')), 'hex'))
on conflict (id) do nothing;

create or replace function app_private.passport_rate_ok(p_prefix text, p_subject text, p_limit integer, p_window_seconds integer)
returns boolean language plpgsql volatile set search_path = '' as $$
declare v_salt text;
begin
  select salt into v_salt from app_private.passport_rate_salt;
  return public.consume_rate_limit(
    p_prefix || ':' || encode(sha256(convert_to(concat_ws('|', v_salt, p_prefix, p_subject), 'UTF8')), 'hex'),
    p_limit, p_window_seconds);
end $$;

-- The cadet id (text) a session-clips object path belongs to, or null when the path is not
-- cadets/<cadet_uuid>/sessions/<uuid>.mp4 (lower-case UUIDs, nothing else).
create or replace function app_private.session_clip_cadet(p_name text) returns text
language sql immutable set search_path = '' as $$
  select case when p_name ~ ('^cadets/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
                             '/sessions/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.mp4$')
              then split_part(p_name, '/', 2) end
$$;

revoke all on function app_private.passport_random_chars(integer), app_private.passport_client_key(),
  app_private.passport_rate_ok(text, text, integer, integer) from public, anon, authenticated;
revoke all on function app_private.session_clip_cadet(text) from public, anon;
grant execute on function app_private.session_clip_cadet(text) to authenticated; -- used by RLS policies below

-- ------------------------------------------------------------------ token generator
-- Returns the new codes. SUPER_ADMIN (signed in), the service role, or the owner (dashboard SQL editor, role 'none' /
-- postgres) only. p_city may be null when p_hub has a city_code. CADET codes: BSAH-<CITY>-<YY>-XXXXXX; DEMO codes:
-- BSAH-DEMO-<YY>-XXXX (p_city ignored). A code already used by a token or a cadet passport is drawn again.
-- app_private is not exposed through PostgREST: call it from the SQL editor or a server-side database connection.
create or replace function app_private.generate_passport_tokens(p_city text, p_yy integer, p_count integer, p_batch text,
  p_kind text default 'CADET', p_hub uuid default null)
returns setof text language plpgsql volatile security definer set search_path = '' as $$
declare
  v_kind text := upper(btrim(coalesce(p_kind, 'CADET')));
  v_city text := upper(btrim(p_city));
  v_batch text := btrim(p_batch);
  v_prefix text;
  v_len integer;
  v_code text;
  v_id uuid;
  v_tries integer;
  i integer;
begin
  if not (app_private.is_super_admin()
          or coalesce(nullif(current_setting('role', true), ''), 'none') in ('none', 'postgres', 'service_role', 'supabase_admin')) then
    raise exception 'only a SUPER_ADMIN may generate passport tokens' using errcode = '42501';
  end if;
  if p_count is null or p_count not between 1 and 5000 then raise exception 'p_count must be between 1 and 5000' using errcode = '22023'; end if;
  if p_yy is null or p_yy not between 0 and 99 then raise exception 'p_yy must be between 0 and 99' using errcode = '22023'; end if;
  if v_kind not in ('CADET', 'DEMO') then raise exception 'p_kind must be CADET or DEMO' using errcode = '22023'; end if;
  if v_batch is null or v_batch !~ '^[A-Za-z0-9_-]{1,40}$' then raise exception 'p_batch must be 1-40 letters, digits, - or _' using errcode = '22023'; end if;
  if p_hub is not null and not exists (select 1 from public.school_hubs h where h.id = p_hub) then
    raise exception 'unknown hub' using errcode = '22023';
  end if;
  if v_kind = 'CADET' then
    if v_city is null and p_hub is not null then select h.city_code into v_city from public.school_hubs h where h.id = p_hub; end if;
    if v_city is null or v_city !~ '^[A-Z]{3}$' then
      raise exception 'a three-letter city code is needed (p_city, or a hub with city_code)' using errcode = '22023';
    end if;
    v_prefix := 'BSAH-' || v_city || '-' || lpad(p_yy::text, 2, '0') || '-';
    v_len := 6;
  else
    v_prefix := 'BSAH-DEMO-' || lpad(p_yy::text, 2, '0') || '-';
    v_len := 4;
  end if;

  for i in 1..p_count loop
    v_tries := 0;
    loop
      v_tries := v_tries + 1;
      if v_tries > 100 then raise exception 'no free code found after 100 draws: the % space is nearly full', v_prefix; end if;
      v_code := v_prefix || app_private.passport_random_chars(v_len);
      continue when exists (select 1 from public.cadets c where c.passport_code = v_code);
      insert into public.passport_tokens (token_code, kind, batch_code, school_hub_id)
      values (v_code, v_kind, v_batch, p_hub)
      on conflict (token_code) do nothing   -- a collision (or a concurrent batch) just draws again
      returning id into v_id;
      exit when v_id is not null;
    end loop;
    v_id := null;
    return next v_code;
  end loop;
  perform app_private.audit('passport.tokens_generated', 'passport_token_batch', v_batch,
    jsonb_build_object('kind', v_kind, 'count', p_count, 'prefix', v_prefix, 'hub_id', p_hub));
end $$;
revoke all on function app_private.generate_passport_tokens(text, integer, integer, text, text, uuid) from public, anon, authenticated;
grant execute on function app_private.generate_passport_tokens(text, integer, integer, text, text, uuid) to authenticated;

-- ------------------------------------------------------------------ public seal (/p/<code>)
-- Returns one of:
--   {"status":"UNKNOWN"}                          unknown or malformed code
--   {"status":"RATE_LIMITED"}                     too many lookups from this client
--   {"status":"UNAVAILABLE"}                      public verification switched off (site_settings.verify_public)
--   {"status":"UNCLAIMED"|"REVOKED","kind":"CADET"|"DEMO"}
--   {"status":"CLAIMED","kind":"CADET","first_name","last_initial","rank","hub_slug","riding_hours","efi_registered"}
--   hub_slug, not the school name: the website shows the hub's public codename (no school is named publicly, 11 Oct 2026 rule).
-- The seal never carries phone, e-mail, address, date of birth, medical notes, payment or the guardian.
-- riding_hours: training_sessions has no duration column, so every logged session counts as 45 minutes
-- (count x 45 / 60, two decimals).
-- Rate limit: 1000 lookups per 10 minutes per client address (the most consume_rate_limit allows). The website calls this from
-- its server, so every visitor shares the server's address here; the website therefore limits each visitor itself (30 per 10
-- minutes, lib/passport/server.ts) and this limit is only the ceiling (review, 30 Nov 2026).
create or replace function public.passport_token_status(p_code text) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  c_client_limit constant integer := 1000;
  c_shared_limit constant integer := 1000;  -- consume_rate_limit caps a limit at 1000
  c_window constant integer := 600;
  v_code text := upper(btrim(coalesce(p_code, '')));
  v_client text := app_private.passport_client_key();
  v_enabled text;
  tok public.passport_tokens;
  cad public.cadets;
  v_hub text;
  v_sessions bigint;
begin
  if not app_private.passport_rate_ok('passportstatus', v_client,
       case when v_client = 'shared' then c_shared_limit else c_client_limit end, c_window) then
    return jsonb_build_object('status', 'RATE_LIMITED');
  end if;
  if char_length(v_code) > 32 or v_code !~
     '^BSAH-(DEMO-[0-9]{2}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}|[A-Z]{3}-[0-9]{2}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})$' then
    return jsonb_build_object('status', 'UNKNOWN');
  end if;
  select s.value into v_enabled from public.site_settings s where s.key = 'verify_public';
  if v_enabled is not null and lower(btrim(v_enabled)) in ('false', '0', 'off', 'no') then
    return jsonb_build_object('status', 'UNAVAILABLE');
  end if;
  select * into tok from public.passport_tokens t where t.token_code = v_code;
  if not found then return jsonb_build_object('status', 'UNKNOWN'); end if;
  if tok.status <> 'CLAIMED' then return jsonb_build_object('status', tok.status, 'kind', tok.kind); end if;
  select * into cad from public.cadets c where c.id = tok.cadet_id;
  if not found then return jsonb_build_object('status', tok.status, 'kind', tok.kind); end if;
  select h.slug into v_hub from public.school_hubs h where h.id = cad.hub_id;
  select count(*) into v_sessions from public.training_sessions s where s.cadet_id = cad.id;
  return jsonb_build_object(
    'status', 'CLAIMED',
    'kind', tok.kind,
    'first_name', cad.first_name,
    'last_initial', upper(left(btrim(cad.last_name), 1)),
    'rank', coalesce(cad.current_rank, 'CADET_SQUIRE'),
    'hub_slug', v_hub,
    'riding_hours', round(v_sessions * 45 / 60.0, 2),
    'efi_registered', coalesce(btrim(cad.efi_registration_id), '') <> '');
end $$;
revoke all on function public.passport_token_status(text) from public;
grant execute on function public.passport_token_status(text) to anon, authenticated;

-- ------------------------------------------------------------------ guardian claim
-- The guardian is signed in (phone OTP or any other sign-in); their public.users row (role PARENT) becomes the cadet's
-- parent. Returns {"ok":true,"cadet_id":"<uuid>"} or {"ok":false,"error":"<CODE>"} with CODE one of
--   RATE_LIMITED            more than 10 claim attempts by this account in an hour
--   PARENT_ACCOUNT_REQUIRED the account is not a PARENT (staff accounts cannot claim)
--   INVALID_INPUT           names must be 1-80 characters, the child 3-25 years old, the guardian name <= 120 characters
--   UNKNOWN_TOKEN           no such card (or a malformed code)
--   DEMO_TOKEN              demo cards are never claimable
--   REVOKED                 the card was revoked
--   ALREADY_CLAIMED         the card already belongs to a cadet
--   HUB_INVALID             p_hub is not an active hub
--   HUB_MISMATCH            the card was printed for another hub
--   PASSPORT_CODE_IN_USE    a cadet already carries this passport code
-- Failures are returned, not raised, so every attempt counts against the rate limit. Not signed in: SQLSTATE 42501.
-- The new cadet takes the cadets defaults (current_rank CADET_SQUIRE) and, when the card was printed with a horse of
-- the same hub, that horse. A guardian_children record (name, date of birth) links the child to the guardian; the date
-- of birth is stored only there. users.full_name is filled from p_guardian_name only while it is blank or 'New User'.
create or replace function public.claim_passport(p_token text, p_cadet_first text, p_cadet_last text, p_dob date,
  p_hub uuid, p_guardian_name text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  c_limit constant integer := 10;
  c_window constant integer := 3600;
  v_uid uuid := auth.uid();
  v_code text := upper(btrim(coalesce(p_token, '')));
  v_first text := btrim(coalesce(p_cadet_first, ''));
  v_last text := btrim(coalesce(p_cadet_last, ''));
  v_guardian text := nullif(btrim(coalesce(p_guardian_name, '')), '');
  v_role text;
  tok public.passport_tokens;
  v_horse uuid;
  v_cadet uuid;
begin
  if v_uid is null then raise exception 'sign in to claim a passport' using errcode = '42501'; end if;
  if not app_private.passport_rate_ok('passportclaim', v_uid::text, c_limit, c_window) then
    return jsonb_build_object('ok', false, 'error', 'RATE_LIMITED');
  end if;
  select u.role into v_role from public.users u where u.id = v_uid;
  if v_role is distinct from 'PARENT' then return jsonb_build_object('ok', false, 'error', 'PARENT_ACCOUNT_REQUIRED'); end if;
  if char_length(v_first) not between 1 and 80 or char_length(v_last) not between 1 and 80
     or p_dob is null or p_dob > current_date - interval '3 years' or p_dob <= current_date - interval '25 years'
     or char_length(coalesce(v_guardian, '')) > 120 then
    return jsonb_build_object('ok', false, 'error', 'INVALID_INPUT');
  end if;
  if char_length(v_code) > 32 or v_code !~
     '^BSAH-(DEMO-[0-9]{2}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}|[A-Z]{3}-[0-9]{2}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})$' then
    return jsonb_build_object('ok', false, 'error', 'UNKNOWN_TOKEN');
  end if;

  select * into tok from public.passport_tokens t where t.token_code = v_code for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'UNKNOWN_TOKEN'); end if;
  if tok.kind = 'DEMO' then return jsonb_build_object('ok', false, 'error', 'DEMO_TOKEN'); end if;
  if tok.status = 'REVOKED' then return jsonb_build_object('ok', false, 'error', 'REVOKED'); end if;
  if tok.status = 'CLAIMED' then return jsonb_build_object('ok', false, 'error', 'ALREADY_CLAIMED'); end if;
  if p_hub is null or not exists (select 1 from public.school_hubs h where h.id = p_hub and coalesce(h.is_active, false)) then
    return jsonb_build_object('ok', false, 'error', 'HUB_INVALID');
  end if;
  if tok.school_hub_id is not null and tok.school_hub_id <> p_hub then
    return jsonb_build_object('ok', false, 'error', 'HUB_MISMATCH');
  end if;
  -- A card printed for one city (BSAH-HYD-…) is activated only at a hub of that city, when the hub has a city code (review).
  if exists (select 1 from public.school_hubs h where h.id = p_hub and h.city_code is not null
             and h.city_code <> split_part(tok.token_code, '-', 2)) then
    return jsonb_build_object('ok', false, 'error', 'HUB_MISMATCH');
  end if;
  if exists (select 1 from public.cadets c where c.passport_code = tok.token_code) then
    return jsonb_build_object('ok', false, 'error', 'PASSPORT_CODE_IN_USE');
  end if;

  select h.id into v_horse from public.equine_fleet h where h.id = tok.assigned_horse_id and h.hub_id = p_hub;
  insert into public.cadets (parent_id, hub_id, assigned_horse_id, first_name, last_name, passport_code)
  values (v_uid, p_hub, v_horse, v_first, v_last, tok.token_code)
  returning id into v_cadet;
  insert into public.guardian_children (guardian_id, first_name, last_name, date_of_birth, cadet_id)
  values (v_uid, v_first, v_last, p_dob, v_cadet);
  if v_guardian is not null then
    update public.users u set full_name = left(v_guardian, 255)
     where u.id = v_uid and (btrim(u.full_name) = '' or u.full_name = 'New User');
  end if;
  update public.passport_tokens t
     set status = 'CLAIMED', cadet_id = v_cadet, school_hub_id = p_hub, claimed_at = now()
   where t.id = tok.id;
  perform app_private.audit('passport.claimed', 'passport_token', tok.id::text, jsonb_build_object('cadet_id', v_cadet));
  return jsonb_build_object('ok', true, 'cadet_id', v_cadet);
end $$;
revoke all on function public.claim_passport(text, text, text, date, uuid, text) from public, anon;
grant execute on function public.claim_passport(text, text, text, date, uuid, text) to authenticated;

-- ------------------------------------------------------------------ session attendance
create table if not exists public.session_attendance (
  id uuid primary key default gen_random_uuid(),
  cadet_id uuid not null references public.cadets (id) on delete cascade,
  instructor_id uuid not null default auth.uid() references public.users (id),
  hub_id uuid not null references public.school_hubs (id),
  horse_id uuid references public.equine_fleet (id) on delete set null,
  training_session_id uuid references public.training_sessions (id) on delete set null,
  logged_at timestamptz not null default now(),
  clip_path text unique,
  clip_status text not null default 'NONE',
  constraint session_attendance_clip_status_check check (clip_status in ('NONE', 'PENDING_UPLOAD', 'UPLOADED')),
  -- the clip lives in session-clips under this row's own cadet
  constraint session_attendance_clip_path_format check (clip_path is null or coalesce(app_private.session_clip_cadet(clip_path) = cadet_id::text, false)),
  constraint session_attendance_clip_needs_path check (clip_status = 'NONE' or clip_path is not null)
);
create index if not exists session_attendance_cadet_idx on public.session_attendance (cadet_id, logged_at desc);
create index if not exists session_attendance_hub_idx on public.session_attendance (hub_id, logged_at desc);
create index if not exists session_attendance_instructor_idx on public.session_attendance (instructor_id);
comment on table public.session_attendance is
  'Instructor attendance log per cadet with an optional clip in bucket session-clips (20261130002000).';

alter table public.session_attendance enable row level security;
revoke all on public.session_attendance from anon, authenticated;
grant select, insert, update, delete on public.session_attendance to authenticated;
drop policy if exists session_attendance_super_admin_all on public.session_attendance;
create policy session_attendance_super_admin_all on public.session_attendance for all to authenticated
  using ((select app_private.is_super_admin())) with check ((select app_private.is_super_admin()));
-- An instructor logs only for a cadet of their own hub, in their own hub, in their own name; the horse (if any) is of
-- that hub and the training session (if any) is that cadet's.
drop policy if exists session_attendance_instructor_insert on public.session_attendance;
create policy session_attendance_instructor_insert on public.session_attendance for insert to authenticated
  with check (
    (select public.current_role_name()) = 'INSTRUCTOR'
    and instructor_id = (select auth.uid())
    and hub_id = (select public.current_hub_id())
    and exists (select 1 from public.cadets c where c.id = session_attendance.cadet_id and c.hub_id = (select public.current_hub_id()))
    and (session_attendance.horse_id is null or exists (select 1 from public.equine_fleet h
           where h.id = session_attendance.horse_id and h.hub_id = (select public.current_hub_id())))
    and (session_attendance.training_session_id is null or exists (select 1 from public.training_sessions s
           where s.id = session_attendance.training_session_id and s.cadet_id = session_attendance.cadet_id)));
drop policy if exists session_attendance_instructor_update on public.session_attendance;
create policy session_attendance_instructor_update on public.session_attendance for update to authenticated
  using (
    (select public.current_role_name()) = 'INSTRUCTOR'
    and instructor_id = (select auth.uid())
    and hub_id = (select public.current_hub_id()))
  with check (
    (select public.current_role_name()) = 'INSTRUCTOR'
    and instructor_id = (select auth.uid())
    and hub_id = (select public.current_hub_id())
    and exists (select 1 from public.cadets c where c.id = session_attendance.cadet_id and c.hub_id = (select public.current_hub_id()))
    and (session_attendance.horse_id is null or exists (select 1 from public.equine_fleet h
           where h.id = session_attendance.horse_id and h.hub_id = (select public.current_hub_id())))
    and (session_attendance.training_session_id is null or exists (select 1 from public.training_sessions s
           where s.id = session_attendance.training_session_id and s.cadet_id = session_attendance.cadet_id)));
drop policy if exists session_attendance_hub_staff_read on public.session_attendance;
create policy session_attendance_hub_staff_read on public.session_attendance for select to authenticated
  using ((select public.current_role_name()) in ('INSTRUCTOR', 'SCHOOL_ADMIN') and hub_id = (select public.current_hub_id()));
drop policy if exists session_attendance_parent_read on public.session_attendance;
create policy session_attendance_parent_read on public.session_attendance for select to authenticated
  using (cadet_id in (select c.id from public.cadets c where c.parent_id = (select auth.uid())));

-- ------------------------------------------------------------------ private bucket session-clips and its policies
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('session-clips', 'session-clips', false, 8388608, array['video/mp4'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Path: cadets/<cadet_uuid>/sessions/<uuid>.mp4 (app_private.session_clip_cadet). The cadets subqueries run under the
-- caller's own cadets RLS (instructor: own hub; parent: own children), and check the hub / parent explicitly as well.
drop policy if exists "session-clips instructor insert" on storage.objects;
create policy "session-clips instructor insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'session-clips'
    and (select public.current_role_name()) = 'INSTRUCTOR'
    and exists (select 1 from public.cadets c
                 where c.id::text = app_private.session_clip_cadet(objects.name) and c.hub_id = (select public.current_hub_id())));
drop policy if exists "session-clips instructor update" on storage.objects;
create policy "session-clips instructor update" on storage.objects for update to authenticated
  using (bucket_id = 'session-clips'
    and (select public.current_role_name()) = 'INSTRUCTOR'
    and exists (select 1 from public.cadets c
                 where c.id::text = app_private.session_clip_cadet(objects.name) and c.hub_id = (select public.current_hub_id())))
  with check (bucket_id = 'session-clips'
    and (select public.current_role_name()) = 'INSTRUCTOR'
    and exists (select 1 from public.cadets c
                 where c.id::text = app_private.session_clip_cadet(objects.name) and c.hub_id = (select public.current_hub_id())));
-- Hub staff read their hub's clips (an instructor needs it to replace an upload; the attendance rows are readable too).
drop policy if exists "session-clips hub staff read" on storage.objects;
create policy "session-clips hub staff read" on storage.objects for select to authenticated
  using (bucket_id = 'session-clips'
    and (select public.current_role_name()) in ('INSTRUCTOR', 'SCHOOL_ADMIN')
    and exists (select 1 from public.cadets c
                 where c.id::text = app_private.session_clip_cadet(objects.name) and c.hub_id = (select public.current_hub_id())));
drop policy if exists "session-clips parent read" on storage.objects;
create policy "session-clips parent read" on storage.objects for select to authenticated
  using (bucket_id = 'session-clips'
    and exists (select 1 from public.cadets c
                 where c.id::text = app_private.session_clip_cadet(objects.name) and c.parent_id = (select auth.uid())));
drop policy if exists "session-clips super admin all" on storage.objects;
create policy "session-clips super admin all" on storage.objects for all to authenticated
  using (bucket_id = 'session-clips' and (select app_private.is_super_admin()))
  with check (bucket_id = 'session-clips' and (select app_private.is_super_admin())
    and app_private.session_clip_cadet(objects.name) is not null);

-- ------------------------------------------------------------------ stall cameras
-- READ FIRST: 20261117001800 (unapplied on 30 Nov 2026) must be applied before this table means anything: until then every
-- signed-in account can read equine_fleet.stall_cctv_rtsp_url directly. This migration does not read that column; the
-- camera is addressed by stream_path (<hub-slug>/<stall>) on the streaming server.
create table if not exists public.stall_cameras (
  id uuid primary key default gen_random_uuid(),
  horse_id uuid not null unique references public.equine_fleet (id) on delete cascade,
  hub_id uuid not null references public.school_hubs (id),
  stream_path text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint stall_cameras_stream_path_format check (stream_path ~ '^[a-z0-9-]+/[a-z0-9-]+$' and char_length(stream_path) <= 200)
);
create index if not exists stall_cameras_hub_idx on public.stall_cameras (hub_id);
comment on table public.stall_cameras is
  'One stall camera per horse (20261130002000). A family sees only the active camera of their own child''s horse in the child''s hub.';

alter table public.stall_cameras enable row level security;
revoke all on public.stall_cameras from anon, authenticated;
grant select, insert, update, delete on public.stall_cameras to authenticated;
drop policy if exists stall_cameras_super_admin_all on public.stall_cameras;
create policy stall_cameras_super_admin_all on public.stall_cameras for all to authenticated
  using ((select app_private.is_super_admin())) with check ((select app_private.is_super_admin()));
drop policy if exists stall_cameras_hub_staff_read on public.stall_cameras;
create policy stall_cameras_hub_staff_read on public.stall_cameras for select to authenticated
  using ((select public.current_role_name()) in ('INSTRUCTOR', 'SCHOOL_ADMIN', 'GROOM') and hub_id = (select public.current_hub_id()));
drop policy if exists stall_cameras_parent_read on public.stall_cameras;
create policy stall_cameras_parent_read on public.stall_cameras for select to authenticated
  using (is_active and exists (select 1 from public.cadets c
           where c.parent_id = (select auth.uid())
             and c.assigned_horse_id = stall_cameras.horse_id
             and c.hub_id = stall_cameras.hub_id));

-- ------------------------------------------------------------------ postcondition
do $$
begin
  if has_table_privilege('anon', 'public.passport_tokens', 'select')
     or has_table_privilege('anon', 'public.session_attendance', 'select')
     or has_table_privilege('anon', 'public.stall_cameras', 'select')
     or has_function_privilege('anon', 'public.claim_passport(text,text,text,date,uuid,text)', 'execute')
     or has_function_privilege('anon', 'app_private.generate_passport_tokens(text,integer,integer,text,text,uuid)', 'execute') then
    raise exception 'anon can still reach a passport table or function (granted to PUBLIC or via another role?): nothing was applied';
  end if;
end $$;

notify pgrst, 'reload schema';
commit;
