-- Rollback of 20261130002000_passport_tokens.sql. Re-runnable: once the tables are gone the guard has nothing to check.
-- It refuses while any passport token, attendance row or stored clip exists (printed cards and children's records):
-- export them, delete the clips through the Storage API, then delete the rows yourself and run it again.
-- Kept: cadets created by claims and their guardian_children records (they are operations / registration records now).
-- Removed: stall_cameras rows (configuration only) and school_hubs.city_code with its values.
-- Run it BEFORE rolling back 20261104001400 (the policies below use app_private.is_super_admin()).
-- One transaction: a failure part-way leaves nothing half removed (review, 30 Nov 2026).
begin;
set local lock_timeout = '10s';
do $$
declare has_rows boolean := false;
begin
  if to_regclass('public.passport_tokens') is not null then
    execute 'select exists (select 1 from public.passport_tokens)' into has_rows;
    if has_rows then raise exception 'passport_tokens still has rows (printed cards); export or delete them first'; end if;
  end if;
  if to_regclass('public.session_attendance') is not null then
    execute 'select exists (select 1 from public.session_attendance)' into has_rows;
    if has_rows then raise exception 'session_attendance still has rows; export or delete them first'; end if;
  end if;
  if exists (select 1 from storage.objects where bucket_id = 'session-clips') then
    raise exception 'bucket session-clips still has files; delete them first';
  end if;
end $$;

drop policy if exists "session-clips instructor insert" on storage.objects;
drop policy if exists "session-clips instructor update" on storage.objects;
drop policy if exists "session-clips hub staff read" on storage.objects;
drop policy if exists "session-clips parent read" on storage.objects;
drop policy if exists "session-clips super admin all" on storage.objects;
delete from storage.buckets b where b.id = 'session-clips'
  and not exists (select 1 from storage.objects o where o.bucket_id = b.id);

drop table if exists public.stall_cameras;
drop table if exists public.session_attendance;
drop function if exists public.claim_passport(text, text, text, date, uuid, text);
drop function if exists public.passport_token_status(text);
drop function if exists app_private.generate_passport_tokens(text, integer, integer, text, text, uuid);
drop table if exists public.passport_tokens;
drop function if exists app_private.session_clip_cadet(text);
drop function if exists app_private.passport_rate_ok(text, text, integer, integer);
drop function if exists app_private.passport_client_key();
drop function if exists app_private.passport_random_chars(integer);
drop table if exists app_private.passport_rate_salt;
do $$ begin
  if to_regclass('app_private.rate_limits') is not null then
    delete from app_private.rate_limits where bucket like 'passportstatus:%' or bucket like 'passportclaim:%';
  end if;
end $$;

alter table public.school_hubs drop constraint if exists school_hubs_city_code_format;
alter table public.school_hubs drop column if exists city_code;

commit;
