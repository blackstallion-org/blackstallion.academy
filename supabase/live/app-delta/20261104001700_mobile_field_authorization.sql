-- Mobile authorization delta for the LIVE operations project (tgwadczrfbljnepoaqtb). MERGED DRAFT, 4 Nov 2026.
-- NOT APPLIED ANYWHERE REAL. Tested only on throwaway replicas: ../tests/run.sh. Applying it needs the owner (D33).
--
-- Merge (4 Nov 2026): the one authorization delta for the app. It absorbs public.app_access_snapshot() from the
-- G3 draft (20261104002000, now in ../superseded/; its other parts overlapped this file). Care schedules, care
-- evidence and the proof-photos storage policy belong to the G5 draft (server/live-delta/g5-field-care), applied
-- after this file; this file therefore has no care-proof command and no proof-photos policy.
--
-- Requires the operations baseline, 20261023001000_website_layer.sql and 20261023001100_security_fixes.sql.
-- Works with or without 20261023001200 / 20261104001400 / 20261104001600, and 001200 can still be applied after it.
-- Re-runnable. Additive except where a gap must be closed (each change names the replica probe it fixes,
-- MOBILE_APP_PLANNING/16_FOUNDATION_VALIDATION.md §5.2):
--   G3     app_access_snapshot(): role, staff hub, children, experiences and capabilities, read fresh on every call
--   S7a/b  signed-in users read only safe columns of equine_fleet and school_hubs (same lists as 001200 for anon);
--          microchips and hub commercials through hub_horses() / hub_commercials(); camera links never reach clients
--   S7c    achievements and session_skills readable only by the child's guardian, the hub's staff and SUPER_ADMIN
--   W1 W5 W6 W10  no direct INSERT/UPDATE/DELETE on training_sessions, session_skills, rank_history, groom_daily_logs,
--          staff_attendance for anon/authenticated; writes go through the field_* functions (care evidence: G5's
--          field.submit_care_evidence), which check role and hub
--   W2     verification flags are no longer true by default; only the server sets them
--   W3 W4  rank changes only through admin_change_cadet_rank() (SUPER_ADMIN until D15 is signed); every change of
--          cadets.current_rank writes rank_history, so passport, /verify and history agree
--   W7     consent is append-only for clients (insert own rows only, server time)
--   W8     instructors read every session of their hub's cadets
--   W9     corrections through field_correct_session() with reason, version check and an append-only history
--   W11    storage policies for session-videos (<hub>/<cadet>/<file>); proof-photos policies come from G5
-- Every client-created row carries client_operation_id + operation_hash: the same id with the same payload returns
-- the original result; the same id with a different payload is refused (HTTP 409 through PostgREST 'PT409').
-- Business rules that are still PROPOSED are marked "default pending Dnn" and kept in one place each.

begin;

-- ------------------------------------------------------------------ preconditions
do $$
begin
  if to_regprocedure('public.current_role_name()') is null or to_regprocedure('public.current_hub_id()') is null then
    raise exception 'public.current_role_name()/current_hub_id() missing: this is not the operations schema this targets';
  end if;
  if to_regprocedure('app_private.audit(text,text,text,jsonb)') is null then
    raise exception 'app_private.audit missing: apply 20261023001000_website_layer.sql first';
  end if;
  if to_regprocedure('app_private.guard_user_privileges()') is null then
    raise exception 'F1 guard missing: apply 20261023001100_security_fixes.sql first';
  end if;
  if (select count(*) from information_schema.columns where table_schema = 'public'
        and (table_name, column_name) in (('training_sessions', 'brass_stamp_verified'), ('groom_daily_logs', 'ai_verified'),
          ('staff_attendance', 'biometric_verified'), ('equine_fleet', 'stall_cctv_rtsp_url'), ('cadets', 'passport_code'))) <> 5 then
    raise exception 'operations columns differ from the 23 Oct 2026 snapshot: review this migration first';
  end if;
end $$;

-- ------------------------------------------------------------------ helpers (app_private, not exposed by PostgREST)
-- Can the caller read records about this cadet? SUPER_ADMIN; the cadet's guardian; INSTRUCTOR/SCHOOL_ADMIN of its hub.
create or replace function app_private.mobile_can_read_cadet(p_cadet uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((
    select u.role = 'SUPER_ADMIN'
        or c.parent_id = u.id
        or (u.role in ('INSTRUCTOR', 'SCHOOL_ADMIN') and u.hub_id is not null and c.hub_id = u.hub_id)
      from public.users u, public.cadets c
     where u.id = auth.uid() and c.id = p_cadet), false)
$$;

create or replace function app_private.mobile_can_read_session(p_session uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((select app_private.mobile_can_read_cadet(s.cadet_id) from public.training_sessions s where s.id = p_session), false)
$$;

-- Storage path: session-videos/<hub id>/<cadet id>/<file>. (proof-photos: G5, <hub id>/<uploader id>/<file>.)
create or replace function app_private.mobile_can_write_object(p_bucket text, p_name text) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare v_role text; v_hub uuid; v_parts text[] := storage.foldername(p_name);
begin
  select u.role, u.hub_id into v_role, v_hub from public.users u where u.id = auth.uid();
  if v_hub is null or coalesce(array_length(v_parts, 1), 0) <> 2 or v_parts[1] <> v_hub::text or p_name like '%..%' then
    return false;
  end if;
  if p_bucket = 'session-videos' and v_role = 'INSTRUCTOR' then
    return exists (select 1 from public.cadets c where c.id::text = v_parts[2] and c.hub_id = v_hub);
  end if;
  return false;
end $$;

-- Clip readers: SUPER_ADMIN, the hub's instructors, the cadet's guardian (school admins: not by default, Q9).
create or replace function app_private.mobile_can_read_object(p_bucket text, p_name text) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare v_role text; v_hub uuid; v_parts text[] := storage.foldername(p_name);
begin
  select u.role, u.hub_id into v_role, v_hub from public.users u where u.id = auth.uid();
  if v_role is null or p_bucket <> 'session-videos' or coalesce(array_length(v_parts, 1), 0) <> 2 then return false; end if;
  if v_role = 'SUPER_ADMIN' then return true; end if;
  if v_role = 'INSTRUCTOR' and v_hub is not null and v_parts[1] = v_hub::text then return true; end if;
  return exists (select 1 from public.cadets c where c.id::text = v_parts[2] and c.parent_id = auth.uid());
end $$;

-- The caller's hub when their role is one of p_roles, else 42501 (HTTP 403).
create or replace function app_private.mobile_staff_hub(p_roles text[]) returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare v_role text; v_hub uuid;
begin
  select u.role, u.hub_id into v_role, v_hub from public.users u where u.id = auth.uid();
  if v_role is null or not (v_role = any (p_roles)) or v_hub is null then
    raise exception 'not allowed for this account' using errcode = '42501';
  end if;
  return v_hub;
end $$;

create or replace function app_private.mobile_op_hash(p jsonb) returns text
language sql stable set search_path = '' as $$ select encode(sha256(convert_to(p::text, 'UTF8')), 'hex') $$;

-- Offline window for evidence times. Engineering default pending Q11 (how long Field Ops works without signal).
create or replace function app_private.mobile_check_observed(p timestamptz) returns void
language plpgsql stable set search_path = '' as $$
begin
  if p is null or p > now() + interval '5 minutes' or p < now() - interval '7 days' then
    raise exception 'observed time must be within the last 7 days and not in the future' using errcode = 'PT422';
  end if;
end $$;

create or replace function app_private.mobile_check_position(p_lat numeric, p_lng numeric, p_accuracy numeric) returns void
language plpgsql immutable set search_path = '' as $$
begin
  if (p_lat is null) <> (p_lng is null) or p_lat not between -90 and 90 or p_lng not between -180 and 180
     or p_accuracy < 0 or p_accuracy > 100000 then
    raise exception 'invalid position' using errcode = 'PT422';
  end if;
end $$;

create or replace function app_private.mobile_distance_m(lat1 numeric, lng1 numeric, lat2 numeric, lng2 numeric) returns numeric
language sql immutable set search_path = '' as $$
  select round((2 * 6371000 * asin(least(1, sqrt(
      power(sin(radians((lat2 - lat1)::float8) / 2), 2)
    + cos(radians(lat1::float8)) * cos(radians(lat2::float8)) * power(sin(radians((lng2 - lng1)::float8) / 2), 2)))))::numeric, 1)
$$;

create or replace function app_private.mobile_reject_update() returns trigger language plpgsql as $$
begin raise exception '% is append-only', tg_table_name using errcode = '42501'; end $$;

revoke all on function app_private.mobile_can_read_cadet(uuid), app_private.mobile_can_read_session(uuid),
  app_private.mobile_can_write_object(text, text), app_private.mobile_can_read_object(text, text),
  app_private.mobile_staff_hub(text[]), app_private.mobile_op_hash(jsonb), app_private.mobile_check_observed(timestamptz),
  app_private.mobile_check_position(numeric, numeric, numeric), app_private.mobile_distance_m(numeric, numeric, numeric, numeric),
  app_private.mobile_reject_update() from public, anon, authenticated;
-- used inside RLS policies, which run as the signed-in user
grant execute on function app_private.mobile_can_read_cadet(uuid), app_private.mobile_can_read_session(uuid),
  app_private.mobile_can_write_object(text, text), app_private.mobile_can_read_object(text, text) to authenticated;

-- ------------------------------------------------------------------ S7a/b: safe columns only for signed-in users
-- A table-level REVOKE also removes column grants, so revoke + grant converges on re-runs. Writes are unchanged here.
revoke select on public.equine_fleet from authenticated;
grant select (id, hub_id, name, breed, height_hands, temperament, is_active, created_at) on public.equine_fleet to authenticated;
revoke select on public.school_hubs from authenticated;
grant select (id, school_name, slug, architectural_tier, address, latitude, longitude, is_active, created_at)
  on public.school_hubs to authenticated;

-- Microchips for staff of the horse's hub (all horses for SUPER_ADMIN). Camera links: service role only.
create or replace function public.hub_horses()
returns table (horse_id uuid, hub_id uuid, name text, breed text, microchip_iso_id text, height_hands numeric,
               temperament text, is_active boolean)
language plpgsql stable security definer set search_path = '' as $$
declare v_role text := public.current_role_name(); v_hub uuid := public.current_hub_id();
begin
  if v_role = 'SUPER_ADMIN' then
    return query select f.id, f.hub_id, f.name::text, f.breed::text, f.microchip_iso_id::text, f.height_hands,
      f.temperament::text, f.is_active from public.equine_fleet f order by f.name;
  elsif v_role in ('INSTRUCTOR', 'GROOM', 'SCHOOL_ADMIN') and v_hub is not null then
    return query select f.id, f.hub_id, f.name::text, f.breed::text, f.microchip_iso_id::text, f.height_hands,
      f.temperament::text, f.is_active from public.equine_fleet f where f.hub_id = v_hub order by f.name;
  else
    raise exception 'not allowed for this account' using errcode = '42501';
  end if;
end $$;

-- Revenue share and contact e-mail for SUPER_ADMIN (all hubs) and a hub's own SCHOOL_ADMIN.
create or replace function public.hub_commercials()
returns table (hub_id uuid, school_name text, contact_email text, revenue_share_percentage numeric)
language plpgsql stable security definer set search_path = '' as $$
declare v_role text := public.current_role_name(); v_hub uuid := public.current_hub_id();
begin
  if v_role = 'SUPER_ADMIN' then
    return query select h.id, h.school_name::text, h.contact_email::text, h.revenue_share_percentage
      from public.school_hubs h order by h.school_name;
  elsif v_role = 'SCHOOL_ADMIN' and v_hub is not null then
    return query select h.id, h.school_name::text, h.contact_email::text, h.revenue_share_percentage
      from public.school_hubs h where h.id = v_hub;
  else
    raise exception 'not allowed for this account' using errcode = '42501';
  end if;
end $$;

-- ------------------------------------------------------------------ S7c, W8: read scopes
drop policy if exists mobile_achievements_scope on public.achievements;
create policy mobile_achievements_scope on public.achievements as restrictive for select to authenticated
  using ((select public.current_role_name()) = 'SUPER_ADMIN' or app_private.mobile_can_read_cadet(cadet_id));
drop policy if exists mobile_session_skills_scope on public.session_skills;
create policy mobile_session_skills_scope on public.session_skills as restrictive for select to authenticated
  using ((select public.current_role_name()) = 'SUPER_ADMIN' or app_private.mobile_can_read_session(session_id));
drop policy if exists mobile_instructor_hub_sessions on public.training_sessions;
create policy mobile_instructor_hub_sessions on public.training_sessions for select to authenticated
  using ((select public.current_role_name()) = 'INSTRUCTOR'
         and cadet_id in (select c.id from public.cadets c where c.hub_id = (select public.current_hub_id())));

-- ------------------------------------------------------------------ W1 W3 W5 W6 W10: no direct writes
revoke insert, update, delete on public.training_sessions, public.session_skills, public.rank_history,
  public.groom_daily_logs, public.staff_attendance from anon, authenticated;

-- ------------------------------------------------------------------ W7: consent is append-only for clients
revoke insert, update, delete on public.consent_records from anon, authenticated;
grant insert (parent_id, cadet_id, consent_type, consent_text_version, is_active) on public.consent_records to authenticated;
drop policy if exists mobile_consent_insert_scope on public.consent_records;
create policy mobile_consent_insert_scope on public.consent_records as restrictive for insert to authenticated
  with check (parent_id = (select auth.uid())
              and (cadet_id is null or exists (select 1 from public.cadets c where c.id = cadet_id and c.parent_id = (select auth.uid()))));
-- A withdrawal is a new row with is_active = false; the current state is the latest row per guardian, cadet and type.

-- ------------------------------------------------------------------ W2: verification flags
alter table public.training_sessions alter column brass_stamp_verified set default false;
alter table public.groom_daily_logs alter column ai_verified drop default;
alter table public.staff_attendance alter column biometric_verified drop default;

-- ------------------------------------------------------------------ check-ins (attendance)
-- One check-in per cadet per hub-local day: default pending D31 (one scan per session). Change = this constraint.
create table if not exists public.cadet_check_ins (
  id uuid primary key default gen_random_uuid(),
  cadet_id uuid not null references public.cadets (id) on delete cascade,
  hub_id uuid not null references public.school_hubs (id),
  session_date date not null,
  scanned_by uuid not null references public.users (id),
  observed_at timestamptz not null,
  received_at timestamptz not null default now(),
  client_operation_id uuid not null,
  operation_hash text not null,
  constraint cadet_check_ins_operation_key unique (client_operation_id),
  constraint cadet_check_ins_one_per_day unique (cadet_id, session_date)
);
create index if not exists cadet_check_ins_hub_day_idx on public.cadet_check_ins (hub_id, session_date);
create index if not exists cadet_check_ins_scanned_by_idx on public.cadet_check_ins (scanned_by);
alter table public.cadet_check_ins enable row level security;
revoke all on public.cadet_check_ins from anon, authenticated;
grant select on public.cadet_check_ins to authenticated;
drop policy if exists cadet_check_ins_read on public.cadet_check_ins;
create policy cadet_check_ins_read on public.cadet_check_ins for select to authenticated
  using (app_private.mobile_can_read_cadet(cadet_id));
drop trigger if exists cadet_check_ins_no_update on public.cadet_check_ins;
create trigger cadet_check_ins_no_update before update on public.cadet_check_ins
  for each row execute function app_private.mobile_reject_update();

-- ------------------------------------------------------------------ training sessions: publication and corrections
alter table public.training_sessions add column if not exists check_in_id uuid references public.cadet_check_ins (id) on delete set null;
alter table public.training_sessions add column if not exists client_operation_id uuid;
alter table public.training_sessions add column if not exists operation_hash text;
alter table public.training_sessions add column if not exists version integer not null default 1;
create unique index if not exists training_sessions_check_in_key on public.training_sessions (check_in_id) where check_in_id is not null;
create unique index if not exists training_sessions_operation_key on public.training_sessions (client_operation_id)
  where client_operation_id is not null;

create table if not exists public.training_session_corrections (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.training_sessions (id) on delete cascade,
  version_before integer not null,
  previous jsonb not null,
  next jsonb not null,
  reason text not null check (char_length(btrim(reason)) between 3 and 500),
  corrected_by uuid not null references public.users (id),
  corrected_at timestamptz not null default now(),
  client_operation_id uuid not null,
  operation_hash text not null,
  constraint training_session_corrections_operation_key unique (client_operation_id)
);
create index if not exists training_session_corrections_session_idx on public.training_session_corrections (session_id, corrected_at);
create index if not exists training_session_corrections_by_idx on public.training_session_corrections (corrected_by);
alter table public.training_session_corrections enable row level security;
revoke all on public.training_session_corrections from anon, authenticated;
grant select on public.training_session_corrections to authenticated;
drop policy if exists training_session_corrections_read on public.training_session_corrections;
create policy training_session_corrections_read on public.training_session_corrections for select to authenticated
  using (app_private.mobile_can_read_session(session_id));
drop trigger if exists training_session_corrections_no_update on public.training_session_corrections;
create trigger training_session_corrections_no_update before update on public.training_session_corrections
  for each row execute function app_private.mobile_reject_update();

-- ------------------------------------------------------------------ staff attendance: evidence columns
-- (Care evidence lives in G5's field.care_submissions; groom_daily_logs only loses client writes and the AI default.)
alter table public.staff_attendance add column if not exists client_operation_id uuid;
alter table public.staff_attendance add column if not exists operation_hash text;
alter table public.staff_attendance add column if not exists observed_at timestamptz;
alter table public.staff_attendance add column if not exists accuracy_m numeric(8,1);
alter table public.staff_attendance add column if not exists distance_m numeric(10,1);
alter table public.staff_attendance add column if not exists verification_state text;
alter table public.staff_attendance alter column punch_in_latitude drop not null;
alter table public.staff_attendance alter column punch_in_longitude drop not null;
do $$ begin
  alter table public.staff_attendance add constraint staff_attendance_verification_state_check
    check (verification_state in ('within_radius', 'outside_radius', 'low_accuracy', 'no_location', 'hub_location_unknown'));
exception when duplicate_object then null; end $$;
create unique index if not exists staff_attendance_operation_key on public.staff_attendance (client_operation_id)
  where client_operation_id is not null;
create index if not exists staff_attendance_open_idx on public.staff_attendance (user_id) where punch_out_time is null;

-- ------------------------------------------------------------------ W3 W4: rank history follows every rank change
alter table public.rank_history add column if not exists client_operation_id uuid;
alter table public.rank_history add column if not exists operation_hash text;
alter table public.rank_history add column if not exists reason text;
create unique index if not exists rank_history_operation_key on public.rank_history (client_operation_id) where client_operation_id is not null;

create or replace function app_private.mobile_rank_history() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.current_rank is distinct from old.current_rank then
    insert into public.rank_history (cadet_id, from_rank, to_rank, promoted_by, client_operation_id, operation_hash, reason)
    values (new.id, old.current_rank, new.current_rank, auth.uid(),
            nullif(current_setting('bsah.rank_operation_id', true), '')::uuid,
            nullif(current_setting('bsah.rank_operation_hash', true), ''),
            coalesce(nullif(current_setting('bsah.rank_reason', true), ''), 'direct update'));
  end if;
  return new;
end $$;
revoke all on function app_private.mobile_rank_history() from public, anon, authenticated;
drop trigger if exists mobile_cadets_rank_history on public.cadets;
create trigger mobile_cadets_rank_history after update of current_rank on public.cadets
  for each row execute function app_private.mobile_rank_history();

-- ------------------------------------------------------------------ W11: storage policies
drop policy if exists "mobile session-videos instructor insert" on storage.objects;
create policy "mobile session-videos instructor insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'session-videos' and app_private.mobile_can_write_object(bucket_id, name));
drop policy if exists "mobile session-videos read" on storage.objects;
create policy "mobile session-videos read" on storage.objects for select to authenticated
  using (bucket_id = 'session-videos' and app_private.mobile_can_read_object(bucket_id, name));
-- No update/delete policy: evidence is immutable for clients; retakes upload a new object name.

-- ------------------------------------------------------------------ commands
-- Errors: 42501 not allowed (403), PT404 not found or not at your hub (404), PT409 conflict (409), PT422 invalid (422).

-- Instructor scans a passport QR (/verify/<passport_code>) and records attendance. A second scan of the same cadet
-- on the same day returns the first check-in.
create or replace function public.field_record_check_in(p_passport_code text, p_observed_at timestamptz, p_operation_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_hub uuid := app_private.mobile_staff_hub(array['INSTRUCTOR']);
  v_cadet public.cadets; v_row public.cadet_check_ins; v_date date; v_hash text; v_dup boolean := false;
begin
  if p_operation_id is null then raise exception 'operation id is required' using errcode = 'PT422'; end if;
  perform app_private.mobile_check_observed(p_observed_at);
  v_hash := app_private.mobile_op_hash(jsonb_build_object('code', btrim(coalesce(p_passport_code, '')),
              'observed', extract(epoch from p_observed_at)));
  select * into v_row from public.cadet_check_ins where client_operation_id = p_operation_id;
  if found then
    if v_row.scanned_by is distinct from auth.uid() or v_row.operation_hash <> v_hash then
      raise exception 'operation id already used for a different request' using errcode = 'PT409';
    end if;
    v_dup := true;
  else
    select * into v_cadet from public.cadets where passport_code = btrim(coalesce(p_passport_code, '')) and hub_id = v_hub;
    if not found then raise exception 'no cadet with this passport code at your hub' using errcode = 'PT404'; end if;
    v_date := (p_observed_at at time zone 'Asia/Kolkata')::date;
    insert into public.cadet_check_ins (cadet_id, hub_id, session_date, scanned_by, observed_at, client_operation_id, operation_hash)
    values (v_cadet.id, v_hub, v_date, auth.uid(), p_observed_at, p_operation_id, v_hash)
    on conflict do nothing
    returning * into v_row;
    if v_row.id is null then
      select * into v_row from public.cadet_check_ins where client_operation_id = p_operation_id;
      if found and (v_row.scanned_by is distinct from auth.uid() or v_row.operation_hash <> v_hash) then
        raise exception 'operation id already used for a different request' using errcode = 'PT409';
      end if;
      if not found then
        select * into v_row from public.cadet_check_ins where cadet_id = v_cadet.id and session_date = v_date;
      end if;
      v_dup := true;
    else
      perform app_private.audit('cadet.checked_in', 'cadet_check_in', v_row.id::text, jsonb_build_object('cadet', v_row.cadet_id));
    end if;
  end if;
  select * into v_cadet from public.cadets where id = v_row.cadet_id;
  return jsonb_build_object('check_in_id', v_row.id, 'cadet_id', v_row.cadet_id,
    'cadet_name', v_cadet.first_name || ' ' || v_cadet.last_name, 'session_date', v_row.session_date,
    'received_at', v_row.received_at, 'duplicate', v_dup);
end $$;

-- Instructor publishes the graded session for a check-in. The seal (brass_stamp_verified) is set only here.
-- p_check_in_operation_id is the client's id of the check-in, so an offline queue can publish without waiting for
-- the server's id. Video is optional (pending Q9) and must already be uploaded to <hub>/<cadet>/.
create or replace function public.field_publish_session(p_check_in_operation_id uuid, p_riding_score integer,
  p_ground_score integer, p_stable_score integer, p_skill_ids uuid[], p_notes text, p_video_object text, p_operation_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_hub uuid := app_private.mobile_staff_hub(array['INSTRUCTOR']);
  v_ci public.cadet_check_ins; v_cadet public.cadets; v_s public.training_sessions; v_skills uuid[]; v_hash text;
begin
  if p_operation_id is null or p_check_in_operation_id is null then
    raise exception 'operation ids are required' using errcode = 'PT422';
  end if;
  if p_riding_score is null or p_ground_score is null or p_stable_score is null
     or p_riding_score not between 1 and 10 or p_ground_score not between 1 and 10 or p_stable_score not between 1 and 10 then
    raise exception 'riding, ground and stable scores must be whole numbers from 1 to 10' using errcode = 'PT422';
  end if;
  if char_length(p_notes) > 2000 then raise exception 'notes are limited to 2000 characters' using errcode = 'PT422'; end if;
  v_skills := array(select distinct x from unnest(coalesce(p_skill_ids, '{}'::uuid[])) x where x is not null order by x);
  if cardinality(v_skills) > 20 then raise exception 'at most 20 skills' using errcode = 'PT422'; end if;
  v_hash := app_private.mobile_op_hash(jsonb_build_object('check_in', p_check_in_operation_id, 'riding', p_riding_score,
    'ground', p_ground_score, 'stable', p_stable_score, 'skills', to_jsonb(v_skills), 'notes', coalesce(p_notes, ''),
    'video', coalesce(p_video_object, '')));

  select * into v_ci from public.cadet_check_ins where client_operation_id = p_check_in_operation_id for update;
  if not found or v_ci.hub_id <> v_hub then raise exception 'check-in not found at your hub' using errcode = 'PT404'; end if;

  select * into v_s from public.training_sessions where client_operation_id = p_operation_id;
  if found then
    if v_s.instructor_id is distinct from auth.uid() or v_s.operation_hash <> v_hash then
      raise exception 'operation id already used for a different request' using errcode = 'PT409';
    end if;
    return jsonb_build_object('session_id', v_s.id, 'version', v_s.version, 'session_date', v_s.session_date, 'duplicate', true);
  end if;
  if exists (select 1 from public.training_sessions t where t.check_in_id = v_ci.id) then
    raise exception 'this check-in already has a published session' using errcode = 'PT409';
  end if;

  select * into v_cadet from public.cadets where id = v_ci.cadet_id;
  if v_cadet.hub_id is distinct from v_hub then
    raise exception 'the cadet is no longer at your hub' using errcode = 'PT409';
  end if;
  if (select count(*) from public.skills k where k.id = any (v_skills) and k.is_active) <> cardinality(v_skills) then
    raise exception 'unknown or retired skill' using errcode = 'PT422';
  end if;
  if p_video_object is not null then
    if p_video_object not like v_hub::text || '/' || v_cadet.id::text || '/%' or p_video_object like '%..%'
       or not exists (select 1 from storage.objects o where o.bucket_id = 'session-videos' and o.name = p_video_object) then
      raise exception 'the video must be uploaded for this cadet first' using errcode = 'PT422';
    end if;
  end if;

  insert into public.training_sessions (cadet_id, instructor_id, horse_id, session_date, riding_score, ground_score,
    stable_score, instructor_notes, video_log_s3_url, brass_stamp_verified, check_in_id, client_operation_id, operation_hash)
  values (v_cadet.id, auth.uid(), v_cadet.assigned_horse_id, v_ci.session_date, p_riding_score, p_ground_score,
    p_stable_score, nullif(btrim(p_notes), ''), p_video_object, true, v_ci.id, p_operation_id, v_hash)
  returning * into v_s;
  insert into public.session_skills (session_id, skill_id) select v_s.id, unnest(v_skills);
  perform app_private.audit('training_session.published', 'training_session', v_s.id::text,
    jsonb_build_object('cadet', v_s.cadet_id, 'skills', cardinality(v_skills), 'video', p_video_object is not null));
  return jsonb_build_object('session_id', v_s.id, 'version', v_s.version, 'session_date', v_s.session_date, 'duplicate', false);
end $$;

-- Correction of a published session: the recording instructor (still at the cadet's hub) or SUPER_ADMIN; default
-- pending Q8. Send the full corrected values. The previous values stay in training_session_corrections.
create or replace function public.field_correct_session(p_session_id uuid, p_expected_version integer,
  p_riding_score integer, p_ground_score integer, p_stable_score integer, p_notes text, p_reason text, p_operation_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_role text := public.current_role_name(); v_hub uuid := public.current_hub_id();
  v_s public.training_sessions; v_c public.training_session_corrections; v_hash text; v_notes text := nullif(btrim(p_notes), '');
begin
  if v_role is null or v_role not in ('INSTRUCTOR', 'SUPER_ADMIN') then
    raise exception 'not allowed for this account' using errcode = '42501';
  end if;
  if p_operation_id is null or p_session_id is null or p_expected_version is null then
    raise exception 'session, expected version and operation id are required' using errcode = 'PT422';
  end if;
  if p_riding_score is null or p_ground_score is null or p_stable_score is null
     or p_riding_score not between 1 and 10 or p_ground_score not between 1 and 10 or p_stable_score not between 1 and 10 then
    raise exception 'riding, ground and stable scores must be whole numbers from 1 to 10' using errcode = 'PT422';
  end if;
  if char_length(p_notes) > 2000 then raise exception 'notes are limited to 2000 characters' using errcode = 'PT422'; end if;
  if p_reason is null or char_length(btrim(p_reason)) not between 3 and 500 then
    raise exception 'a reason of 3 to 500 characters is required' using errcode = 'PT422';
  end if;
  v_hash := app_private.mobile_op_hash(jsonb_build_object('session', p_session_id, 'expected', p_expected_version,
    'riding', p_riding_score, 'ground', p_ground_score, 'stable', p_stable_score, 'notes', coalesce(v_notes, ''),
    'reason', btrim(p_reason)));

  select * into v_s from public.training_sessions where id = p_session_id for update;
  if not found then raise exception 'session not found' using errcode = 'PT404'; end if;
  select * into v_c from public.training_session_corrections where client_operation_id = p_operation_id;
  if found then
    if v_c.corrected_by is distinct from auth.uid() or v_c.operation_hash <> v_hash then
      raise exception 'operation id already used for a different request' using errcode = 'PT409';
    end if;
    return jsonb_build_object('session_id', v_c.session_id, 'version', v_c.version_before + 1, 'correction_id', v_c.id, 'duplicate', true);
  end if;
  if v_role = 'INSTRUCTOR' and (v_s.instructor_id is distinct from auth.uid()
      or not exists (select 1 from public.cadets c where c.id = v_s.cadet_id and c.hub_id = v_hub)) then
    raise exception 'only the instructor who recorded the session, at the cadet''s hub, or a super admin may correct it'
      using errcode = '42501';
  end if;
  if v_s.version <> p_expected_version then
    raise exception 'the session changed since it was loaded (version %)', v_s.version using errcode = 'PT409';
  end if;
  if v_s.riding_score = p_riding_score and v_s.ground_score = p_ground_score and v_s.stable_score = p_stable_score
     and v_s.instructor_notes is not distinct from v_notes then
    raise exception 'nothing to correct' using errcode = 'PT422';
  end if;

  insert into public.training_session_corrections (session_id, version_before, previous, next, reason, corrected_by,
    client_operation_id, operation_hash)
  values (v_s.id, v_s.version,
    jsonb_build_object('riding', v_s.riding_score, 'ground', v_s.ground_score, 'stable', v_s.stable_score, 'notes', v_s.instructor_notes),
    jsonb_build_object('riding', p_riding_score, 'ground', p_ground_score, 'stable', p_stable_score, 'notes', v_notes),
    btrim(p_reason), auth.uid(), p_operation_id, v_hash)
  returning * into v_c;
  update public.training_sessions set riding_score = p_riding_score, ground_score = p_ground_score,
    stable_score = p_stable_score, instructor_notes = v_notes, version = version + 1 where id = v_s.id;
  perform app_private.audit('training_session.corrected', 'training_session', v_s.id::text,
    jsonb_build_object('version', v_s.version + 1, 'correction', v_c.id));
  return jsonb_build_object('session_id', v_s.id, 'version', v_s.version + 1, 'correction_id', v_c.id, 'duplicate', false);
end $$;

-- Staff punch-in: server time, location evidence and a verification state; never a "biometric verified" claim.
-- Radius and accuracy threshold 50 m from the source (FR-012), defaults pending Q10/D11.
create or replace function public.field_punch_in(p_latitude numeric, p_longitude numeric, p_accuracy_m numeric,
  p_observed_at timestamptz, p_operation_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  c_radius_m constant numeric := 50;
  v_hub uuid := app_private.mobile_staff_hub(array['INSTRUCTOR', 'GROOM']);
  v_h public.school_hubs; v_row public.staff_attendance; v_hash text; v_dist numeric; v_state text;
begin
  if p_operation_id is null then raise exception 'operation id is required' using errcode = 'PT422'; end if;
  perform app_private.mobile_check_observed(p_observed_at);
  perform app_private.mobile_check_position(p_latitude, p_longitude, p_accuracy_m);
  v_hash := app_private.mobile_op_hash(jsonb_build_object('lat', p_latitude, 'lng', p_longitude, 'accuracy', p_accuracy_m,
    'observed', extract(epoch from p_observed_at)));
  perform pg_advisory_xact_lock(hashtextextended('bsah.punch.' || auth.uid()::text, 0));
  select * into v_row from public.staff_attendance where client_operation_id = p_operation_id;
  if found then
    if v_row.user_id is distinct from auth.uid() or v_row.operation_hash <> v_hash then
      raise exception 'operation id already used for a different request' using errcode = 'PT409';
    end if;
    return jsonb_build_object('attendance_id', v_row.id, 'verification_state', v_row.verification_state,
      'distance_m', v_row.distance_m, 'duplicate', true);
  end if;
  if exists (select 1 from public.staff_attendance a where a.user_id = auth.uid() and a.punch_out_time is null
               and a.punch_in_time > now() - interval '24 hours') then
    raise exception 'already punched in; punch out first' using errcode = 'PT409';
  end if;
  select * into v_h from public.school_hubs where id = v_hub;
  if p_latitude is not null and v_h.latitude is not null then
    v_dist := app_private.mobile_distance_m(v_h.latitude, v_h.longitude, p_latitude, p_longitude);
  end if;
  v_state := case
    when p_latitude is null then 'no_location'
    when v_h.latitude is null or v_h.longitude is null then 'hub_location_unknown'
    when p_accuracy_m is null or p_accuracy_m > c_radius_m then 'low_accuracy'
    when v_dist > c_radius_m then 'outside_radius'
    else 'within_radius' end;
  insert into public.staff_attendance (user_id, hub_id, punch_in_latitude, punch_in_longitude, observed_at, accuracy_m,
    distance_m, verification_state, client_operation_id, operation_hash)
  values (auth.uid(), v_hub, p_latitude, p_longitude, p_observed_at, p_accuracy_m, v_dist, v_state, p_operation_id, v_hash)
  returning * into v_row;
  perform app_private.audit('staff.punched_in', 'staff_attendance', v_row.id::text, jsonb_build_object('state', v_state));
  return jsonb_build_object('attendance_id', v_row.id, 'verification_state', v_state, 'distance_m', v_dist, 'duplicate', false);
end $$;

create or replace function public.field_punch_out(p_attendance_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_hub uuid := app_private.mobile_staff_hub(array['INSTRUCTOR', 'GROOM']); v_row public.staff_attendance;
begin
  select * into v_row from public.staff_attendance where id = p_attendance_id and user_id = auth.uid() for update;
  if not found then raise exception 'attendance record not found' using errcode = 'PT404'; end if;
  if v_row.punch_out_time is not null then
    return jsonb_build_object('attendance_id', v_row.id, 'punch_out_time', v_row.punch_out_time, 'duplicate', true);
  end if;
  update public.staff_attendance set punch_out_time = now() where id = v_row.id returning * into v_row;
  perform app_private.audit('staff.punched_out', 'staff_attendance', v_row.id::text, '{}'::jsonb);
  return jsonb_build_object('attendance_id', v_row.id, 'punch_out_time', v_row.punch_out_time, 'duplicate', false);
end $$;

-- Rank change: SUPER_ADMIN only until D15 (who promotes, on what evidence) is signed. The trigger writes history.
create or replace function public.admin_change_cadet_rank(p_cadet_id uuid, p_to_rank text, p_reason text, p_operation_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_cadet public.cadets; v_h public.rank_history; v_hash text;
begin
  if coalesce(public.current_role_name(), '') <> 'SUPER_ADMIN' then
    raise exception 'only a super admin may change a rank until D15 is decided' using errcode = '42501';
  end if;
  if p_operation_id is null or p_cadet_id is null then raise exception 'cadet and operation id are required' using errcode = 'PT422'; end if;
  if p_to_rank is null or p_to_rank not in ('CADET_SQUIRE', 'CADET_RIDER', 'CADET_KNIGHT', 'SOVEREIGN_LANCER') then
    raise exception 'unknown rank' using errcode = 'PT422';
  end if;
  if p_reason is null or char_length(btrim(p_reason)) not between 3 and 500 then
    raise exception 'a reason of 3 to 500 characters is required' using errcode = 'PT422';
  end if;
  v_hash := app_private.mobile_op_hash(jsonb_build_object('cadet', p_cadet_id, 'to', p_to_rank, 'reason', btrim(p_reason)));
  select * into v_cadet from public.cadets where id = p_cadet_id for update;
  if not found then raise exception 'cadet not found' using errcode = 'PT404'; end if;
  select * into v_h from public.rank_history where client_operation_id = p_operation_id;
  if found then
    if v_h.promoted_by is distinct from auth.uid() or v_h.operation_hash <> v_hash then
      raise exception 'operation id already used for a different request' using errcode = 'PT409';
    end if;
    return jsonb_build_object('rank_history_id', v_h.id, 'current_rank', v_cadet.current_rank, 'duplicate', true);
  end if;
  if v_cadet.current_rank = p_to_rank then raise exception 'the cadet already holds this rank' using errcode = 'PT409'; end if;
  perform set_config('bsah.rank_operation_id', p_operation_id::text, true);
  perform set_config('bsah.rank_operation_hash', v_hash, true);
  perform set_config('bsah.rank_reason', btrim(p_reason), true);
  update public.cadets set current_rank = p_to_rank where id = p_cadet_id;
  perform set_config('bsah.rank_operation_id', '', true);
  perform set_config('bsah.rank_operation_hash', '', true);
  perform set_config('bsah.rank_reason', '', true);
  select * into v_h from public.rank_history where client_operation_id = p_operation_id;
  perform app_private.audit('cadet.rank_changed', 'cadet', p_cadet_id::text,
    jsonb_build_object('from', v_cadet.current_rank, 'to', p_to_rank));
  return jsonb_build_object('rank_history_id', v_h.id, 'current_rank', p_to_rank, 'duplicate', false);
end $$;

-- ------------------------------------------------------------------ access snapshot (from the G3 draft)
-- The app's one trusted source for routing: role, staff hub, linked children, experiences and capabilities, derived
-- from public.users + public.cadets on every call (no cached claims), so a revoked role disappears on the next call.
-- JSON shape unchanged from G3 (foundations/client-auth parses it). Capabilities mirror the server rules in this file:
-- punchIn is INSTRUCTOR/GROOM only (G3 also said SCHOOL_ADMIN, which field_punch_in refuses). submitCareProof stays
-- GROOM, although G5 also lets an assigned INSTRUCTOR submit — align when Q10/D20 is decided.
create or replace function public.app_access_snapshot() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  u public.users;
  v_staff boolean;
  v_children jsonb;
  v_exp text[] := '{}';
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '42501'; end if;
  select * into u from public.users where id = auth.uid();
  if not found then
    return jsonb_build_object('userId', auth.uid(), 'status', 'no_profile', 'role', null, 'hubId', null,
      'experiences', '[]'::jsonb, 'children', '[]'::jsonb, 'capabilities', '{}'::jsonb, 'issuedAt', now());
  end if;
  v_staff := u.role in ('INSTRUCTOR', 'GROOM', 'SCHOOL_ADMIN')
             and exists (select 1 from public.school_hubs h where h.id = u.hub_id);
  select coalesce(jsonb_agg(jsonb_build_object('cadetId', c.id, 'firstName', c.first_name, 'hubId', c.hub_id)
                            order by c.first_name, c.id), '[]'::jsonb)
    into v_children from public.cadets c where c.parent_id = u.id;
  if jsonb_array_length(v_children) > 0 then v_exp := v_exp || 'family'::text; end if;
  if v_staff then v_exp := v_exp || 'field'::text; end if;
  return jsonb_build_object(
    'userId', u.id,
    'status', case when cardinality(v_exp) = 0 then 'no_access' else 'active' end,
    'role', u.role,
    'hubId', case when v_staff then u.hub_id end,
    'experiences', to_jsonb(v_exp),
    'children', v_children,
    'capabilities', jsonb_build_object(
      'recordAssessment',   v_staff and u.role = 'INSTRUCTOR',
      'uploadSessionVideo', v_staff and u.role = 'INSTRUCTOR',
      'submitCareProof',    v_staff and u.role = 'GROOM',
      'punchIn',            v_staff and u.role in ('INSTRUCTOR', 'GROOM'),
      'viewHubCadets',      v_staff and u.role in ('INSTRUCTOR', 'SCHOOL_ADMIN')),
    'issuedAt', now());
end $$;

revoke all on function public.hub_horses(), public.hub_commercials(), public.app_access_snapshot(),
  public.field_record_check_in(text, timestamptz, uuid),
  public.field_publish_session(uuid, integer, integer, integer, uuid[], text, text, uuid),
  public.field_correct_session(uuid, integer, integer, integer, integer, text, text, uuid),
  public.field_punch_in(numeric, numeric, numeric, timestamptz, uuid), public.field_punch_out(uuid),
  public.admin_change_cadet_rank(uuid, text, text, uuid) from public, anon;
grant execute on function public.hub_horses(), public.hub_commercials(), public.app_access_snapshot(),
  public.field_record_check_in(text, timestamptz, uuid),
  public.field_publish_session(uuid, integer, integer, integer, uuid[], text, text, uuid),
  public.field_correct_session(uuid, integer, integer, integer, integer, text, text, uuid),
  public.field_punch_in(numeric, numeric, numeric, timestamptz, uuid), public.field_punch_out(uuid),
  public.admin_change_cadet_rank(uuid, text, text, uuid) to authenticated;

commit;
