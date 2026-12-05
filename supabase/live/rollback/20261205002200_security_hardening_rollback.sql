-- Rollback of 20261205002200_security_hardening.sql. Re-runnable, one transaction.
-- Restores the staff helpers' role-only bodies (20261023001000 / 20261104001400), drops the factor check and the six restrictive
-- intake policies, and resets the search_path of the two trigger functions.
-- The bsah-media limits are deliberately kept: they are the media library's own values (20261029001300) and the bucket was
-- created without them by hand; removing them would only reopen an unlimited public bucket.
begin;

create or replace function app_private.is_website_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_role_name() = 'SUPER_ADMIN', false)
$$;
create or replace function app_private.is_admissions() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_role_name() in ('SUPER_ADMIN', 'ADMISSIONS'), false)
$$;
create or replace function app_private.is_super_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_role_name() = 'SUPER_ADMIN', false)
$$;
drop function if exists app_private.mfa_satisfied();

drop policy if exists intake_defaults_anon on public.mou_requests;
drop policy if exists intake_defaults_signed_in on public.mou_requests;
drop policy if exists intake_defaults_anon on public.executive_appointments;
drop policy if exists intake_defaults_signed_in on public.executive_appointments;
drop policy if exists intake_defaults_anon on public.qr_lead_captures;
drop policy if exists intake_defaults_signed_in on public.qr_lead_captures;

alter function app_private.set_updated_at() reset search_path;
alter function app_private.reject_mutation() reset search_path;

commit;
