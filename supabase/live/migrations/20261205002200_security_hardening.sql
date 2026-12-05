-- Security hardening (security audit, 5 Dec 2026). Re-runnable, one transaction.
-- APPLIED to the live project on 5 Dec 2026 (owner's approval; through the SQL API, so it is not listed in Supabase's
-- migration history).
-- Apply after 20261023001200_anon_privacy_hardening.sql and 20261104001400_registration_admissions.sql (refuses otherwise).
-- Rollback: supabase/live/rollback/20261205002200_security_hardening_rollback.sql.
-- Replica test: supabase/live/tests/run_as_applied.sh (stage 95), on the migrations in the order the live project has them.
--
-- 1. Multi-factor sign-in is enforced by the database for website staff, not only by the website.
--    The staff console already requires a second factor (aal2) in production (lib/auth/mfa.ts), but the three helpers that
--    every website staff policy and RPC uses (app_private.is_website_staff / is_admissions / is_super_admin) only looked at
--    the role. A staff password alone, used against the API with the publishable key, therefore read what the console
--    protects with MFA. The helpers now also require an aal2 session whenever the account has a verified factor (Supabase's
--    documented pattern). An account with no verified factor is unchanged: nobody is locked out by this file, and the
--    console's own enrolment step (/admin/mfa) still applies.
--    Not covered here: the operations apps' tables whose policies call public.current_role_name() directly.
-- 2. The three public intake tables (mou_requests, executive_appointments, qr_lead_captures) take inserts from visitors.
--    A visitor could also set the workflow column (an MOU 'SIGNED', an appointment 'CONFIRMED', a QR lead
--    'converted_to_enrollment'). Restrictive INSERT policies now hold those columns at their defaults for anon and for
--    signed-in users who are not SUPER_ADMIN. Existing rows, the columns a form may send and the rate limit are unchanged.
-- 3. The trigger functions app_private.set_updated_at and app_private.reject_mutation get a fixed, empty search_path
--    (Supabase advisor 0011). Their bodies use only pg_catalog.
-- 4. The public bucket bsah-media gets the media library's limits (50 MB; images, video, glb), the values of
--    20261029001300_bsah_media_library.sql, which is not applied on the live project. The bucket holds no objects today.
begin;

do $$
begin
  if to_regprocedure('app_private.is_admissions()') is null then
    raise exception 'apply 20261104001400_registration_admissions.sql first (app_private.is_admissions is missing)';
  end if;
  if to_regprocedure('app_private.anon_insert_guard_limit()') is null then
    raise exception 'apply 20261023001200_anon_privacy_hardening.sql first (the intake rate limit is missing)';
  end if;
  if to_regclass('auth.mfa_factors') is null then
    raise exception 'auth.mfa_factors is missing: this file is for a Supabase project';
  end if;
end $$;

-- ------------------------------------------------------------------ 1: MFA in the staff helpers
-- True for an aal2 session, or when the signed-in account has no verified factor yet.
create or replace function app_private.mfa_satisfied() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
      or not exists (select 1 from auth.mfa_factors f where f.user_id = (select auth.uid()) and f.status = 'verified')
$$;
revoke all on function app_private.mfa_satisfied() from public, anon, authenticated;

-- Same role tests as before (20261023001000, 20261104001400), plus the factor check. CREATE OR REPLACE keeps their grants.
create or replace function app_private.is_website_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_role_name() = 'SUPER_ADMIN', false) and app_private.mfa_satisfied()
$$;
create or replace function app_private.is_admissions() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_role_name() in ('SUPER_ADMIN', 'ADMISSIONS'), false) and app_private.mfa_satisfied()
$$;
create or replace function app_private.is_super_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_role_name() = 'SUPER_ADMIN', false) and app_private.mfa_satisfied()
$$;

-- ------------------------------------------------------------------ 2: intake workflow columns stay at their defaults
drop policy if exists intake_defaults_anon on public.mou_requests;
create policy intake_defaults_anon on public.mou_requests as restrictive for insert to anon
  with check (coalesce(status, 'PENDING') = 'PENDING');
drop policy if exists intake_defaults_signed_in on public.mou_requests;
create policy intake_defaults_signed_in on public.mou_requests as restrictive for insert to authenticated
  with check (coalesce(status, 'PENDING') = 'PENDING' or (select app_private.is_super_admin()));

drop policy if exists intake_defaults_anon on public.executive_appointments;
create policy intake_defaults_anon on public.executive_appointments as restrictive for insert to anon
  with check (coalesce(status, 'SCHEDULED') = 'SCHEDULED');
drop policy if exists intake_defaults_signed_in on public.executive_appointments;
create policy intake_defaults_signed_in on public.executive_appointments as restrictive for insert to authenticated
  with check (coalesce(status, 'SCHEDULED') = 'SCHEDULED' or (select app_private.is_super_admin()));

drop policy if exists intake_defaults_anon on public.qr_lead_captures;
create policy intake_defaults_anon on public.qr_lead_captures as restrictive for insert to anon
  with check (converted_to_enrollment is not true);
drop policy if exists intake_defaults_signed_in on public.qr_lead_captures;
create policy intake_defaults_signed_in on public.qr_lead_captures as restrictive for insert to authenticated
  with check (converted_to_enrollment is not true or (select app_private.is_super_admin()));

-- ------------------------------------------------------------------ 3: fixed search_path on the two trigger functions
alter function app_private.set_updated_at() set search_path = '';
alter function app_private.reject_mutation() set search_path = '';

-- ------------------------------------------------------------------ 4: limits on the public media bucket
update storage.buckets
   set file_size_limit = 52428800,
       allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'video/mp4', 'video/webm', 'model/gltf-binary']
 where id = 'bsah-media';

-- ------------------------------------------------------------------ self-check
do $$
begin
  if exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
              where n.nspname = 'app_private' and p.proname in ('is_website_staff', 'is_admissions', 'is_super_admin')
                and p.prosrc !~ 'mfa_satisfied') then
    raise exception 'a staff helper does not check the second factor';
  end if;
  if has_function_privilege('anon', 'app_private.mfa_satisfied()', 'execute') then
    raise exception 'anon can call app_private.mfa_satisfied';
  end if;
  if (select count(*) from pg_policies where schemaname = 'public' and policyname in ('intake_defaults_anon', 'intake_defaults_signed_in')
        and permissive = 'RESTRICTIVE') <> 6 then
    raise exception 'the six restrictive intake policies are not all in place';
  end if;
end $$;

commit;
