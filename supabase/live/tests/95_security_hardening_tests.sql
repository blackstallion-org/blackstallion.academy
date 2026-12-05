-- Security hardening (20261205002200). Run by run_as_applied.sh after the registration tests (70), once after the migration
-- (:'phase' = 'after', also after a re-apply) and once after its rollback (:'phase' = 'rolled-back'). THROWAWAY Postgres only.
-- Every check runs as the API role (anon / authenticated) through Row Level Security, with the JWT `aal` claim set the way
-- Supabase sets it: aal1 after a password, aal2 after the second factor.
select coalesce(max(n), 0) as start_n from t.results \gset
select set_config('t.phase', :'phase', false);
create or replace function t.aal(v text) returns void language sql as $$
  select set_config('request.jwt.claims', case when v is null then '' else json_build_object('aal', v)::text end, true) $$;
-- "refused": the row count is 0 or the role has no privilege at all
create or replace function t.denied(got text) returns text language sql as $$ select (got in ('0', 'ERR:42501'))::text $$;

do $$
declare
  after boolean := current_setting('t.phase') = 'after';
  sa uuid := '00000000-0000-0000-0000-0000000000a1';      -- SUPER_ADMIN
  parent uuid := '00000000-0000-0000-0000-0000000000b1';  -- PARENT, not an applicant
  g uuid := '00000000-0000-0000-0000-0000000000c1';       -- guardian with applications (70)
  adm uuid := '00000000-0000-0000-0000-0000000000c2';     -- ADMISSIONS (70)
  app uuid;
  base_leads text; base_apps text; base_audit text; adm_apps text;
  mou text := $q$insert into public.mou_requests (school_name, representative_name, email, phone_number%s) values ('SEC95 School', 'Rep', 'rep@example.test', '+91 98765 43210'%s)$q$;
  appt text := $q$insert into public.executive_appointments (school_name, representative_name, designation, phone_number, email, preferred_date, preferred_time_slot%s) values ('SEC95 School', 'Rep', 'Principal', '+91 98765 43210', 'rep@example.test', current_date + 7, 'morning'%s)$q$;
  qr text := $q$insert into public.qr_lead_captures (hub_slug, parent_name, parent_phone%s) values ('sec95-hub', 'SEC95 Parent', '+91 98765 43210'%s)$q$;
begin
  delete from auth.mfa_factors where user_id in (sa, parent, adm);
  select id into app from public.applications where applicant_id = g and status <> 'draft' limit 1;
  perform t.eq('setup: a submitted application exists', (app is not null)::text, 'true');
  perform public.submit_lead_v2('cadet'::public.lead_type, 'parents', 'Sec Ninetyfive', 'sec95@example.test', null, '{}'::jsonb,
    '2026-10-draft', true, '{}'::jsonb, 'sec95_lead_000000001');
  perform t.eq('setup: there are enquiries to protect', ((select count(*) from public.onboarding_leads) > 0)::text, 'true');

  -- ---------------------------------------------------------------- staff access without and with a verified factor
  perform t.aal('aal1');
  base_leads := t.scalar(sa, 'authenticated', 'select count(*) from public.onboarding_leads');
  base_apps := t.scalar(sa, 'authenticated', 'select count(*) from public.applications');
  base_audit := t.scalar(sa, 'authenticated', 'select count(*) from public.audit_events');
  adm_apps := t.scalar(adm, 'authenticated', 'select count(*) from public.applications');
  perform t.eq('mfa: a SUPER_ADMIN with no factor keeps staff access at aal1', t.scalar(sa, 'authenticated', 'select app_private.is_website_staff()::text'), 'true');
  perform t.eq('mfa: and reads the enquiries', (base_leads::int > 0)::text, 'true');
  perform t.eq('mfa: and the applications', (base_apps::int > 0)::text, 'true');
  -- a factor on someone else's account changes nothing for this one
  insert into auth.mfa_factors (user_id, status) values (parent, 'verified');
  perform t.eq('mfa: another account''s factor does not affect this one', t.scalar(sa, 'authenticated', 'select app_private.is_super_admin()::text'), 'true');
  -- an unverified (abandoned) enrolment is not a factor yet
  insert into auth.mfa_factors (user_id, status) values (sa, 'unverified');
  perform t.eq('mfa: an unverified enrolment does not count', t.scalar(sa, 'authenticated', 'select app_private.is_super_admin()::text'), 'true');
  insert into auth.mfa_factors (user_id, status) values (sa, 'verified');
  insert into auth.mfa_factors (user_id, status) values (adm, 'verified');

  if after then
    perform t.aal('aal1');
    perform t.eq('mfa: SUPER_ADMIN with a factor, password only (aal1): not website staff', t.scalar(sa, 'authenticated', 'select app_private.is_website_staff()::text'), 'false');
    perform t.eq('mfa: aal1: not super admin', t.scalar(sa, 'authenticated', 'select app_private.is_super_admin()::text'), 'false');
    perform t.eq('mfa: aal1: not admissions', t.scalar(sa, 'authenticated', 'select app_private.is_admissions()::text'), 'false');
    perform t.eq('mfa: aal1: reads no enquiries', t.scalar(sa, 'authenticated', 'select count(*) from public.onboarding_leads'), '0');
    perform t.eq('mfa: aal1: reads no applications', t.scalar(sa, 'authenticated', 'select count(*) from public.applications'), '0');
    perform t.eq('mfa: aal1: reads no audit trail', t.scalar(sa, 'authenticated', 'select count(*) from public.audit_events'), '0');
    perform t.eq('mfa: aal1: cannot change an enquiry', t.dml(sa, 'authenticated', $q$update public.onboarding_leads set status = status$q$), 'OK:0');
    perform t.eq('mfa: aal1: cannot review an application (RPC)', t.scalar(sa, 'authenticated',
      format($q$select public.application_review(%L, 'under_review', null)::text$q$, app)), 'ERR:42501');
    perform t.eq('mfa: aal1: cannot activate a staff account (RPC)', t.scalar(sa, 'authenticated',
      format($q$select public.application_activate_account(%L, 'INSTRUCTOR')::text$q$, app)), 'ERR:42501');
    perform t.eq('mfa: aal1: cannot read private documents', t.scalar(sa, 'authenticated',
      $q$select count(*) from storage.objects where bucket_id in ('private-documents', 'application-documents', 'user-uploads')$q$), '0');
    perform t.eq('mfa: ADMISSIONS with a factor at aal1: not admissions', t.scalar(adm, 'authenticated', 'select app_private.is_admissions()::text'), 'false');
    perform t.eq('mfa: ADMISSIONS at aal1: reads no applications', t.scalar(adm, 'authenticated', 'select count(*) from public.applications'), '0');
    perform t.aal(null);
    perform t.eq('mfa: no aal claim at all counts as aal1', t.scalar(sa, 'authenticated', 'select app_private.is_website_staff()::text'), 'false');
    perform t.aal('aal2');
    perform t.eq('mfa: after the second factor (aal2): website staff again', t.scalar(sa, 'authenticated', 'select app_private.is_website_staff()::text'), 'true');
    perform t.eq('mfa: aal2: reads the same enquiries as before', t.scalar(sa, 'authenticated', 'select count(*) from public.onboarding_leads'), base_leads);
    perform t.eq('mfa: aal2: reads the same applications as before', t.scalar(sa, 'authenticated', 'select count(*) from public.applications'), base_apps);
    perform t.eq('mfa: aal2: reads the same audit trail as before', t.scalar(sa, 'authenticated', 'select count(*) from public.audit_events'), base_audit);
    perform t.eq('mfa: ADMISSIONS at aal2: reads its applications again', t.scalar(adm, 'authenticated', 'select count(*) from public.applications'), adm_apps);
    perform t.eq('mfa: the factor check is not callable by anon', t.scalar(null, 'anon', 'select app_private.mfa_satisfied()::text'), 'ERR:42501');
    perform t.eq('mfa: nor by a signed-in user', t.scalar(parent, 'authenticated', 'select app_private.mfa_satisfied()::text'), 'ERR:42501');
  else
    perform t.aal('aal1');
    perform t.eq('rolled back: the helpers are role-only again (factor ignored at aal1)', t.scalar(sa, 'authenticated', 'select app_private.is_website_staff()::text'), 'true');
    perform t.eq('rolled back: the factor check is gone', (to_regprocedure('app_private.mfa_satisfied()') is null)::text, 'true');
  end if;
  delete from auth.mfa_factors where user_id in (sa, parent, adm);

  -- ---------------------------------------------------------------- intake tables: workflow columns stay at their defaults
  delete from app_private.rate_limits;  -- the earlier stages used up the shared visitor bucket of this throwaway database
  perform t.aal('aal1');
  perform t.eq('intake: a visitor''s MOU request is accepted', t.dml(null, 'anon', format(mou, '', '')), 'OK:1');
  perform t.eq('intake: a visitor''s appointment is accepted', t.dml(null, 'anon', format(appt, '', '')), 'OK:1');
  perform t.eq('intake: a visitor''s QR lead is accepted', t.dml(null, 'anon', format(qr, '', '')), 'OK:1');
  perform t.eq('intake: a visitor may send the default status explicitly', t.dml(null, 'anon', format(mou, ', status', ', ''PENDING''')), 'OK:1');
  if after then
    perform t.eq('intake: a visitor cannot file an MOU as SIGNED', t.dml(null, 'anon', format(mou, ', status', ', ''SIGNED''')), 'ERR:42501');
    perform t.eq('intake: a visitor cannot book an appointment as CONFIRMED', t.dml(null, 'anon', format(appt, ', status', ', ''CONFIRMED''')), 'ERR:42501');
    perform t.eq('intake: a visitor cannot mark a QR lead converted', t.dml(null, 'anon', format(qr, ', converted_to_enrollment', ', true')), 'ERR:42501');
    perform t.eq('intake: a signed-in parent cannot file an MOU as SIGNED', t.dml(parent, 'authenticated', format(mou, ', status', ', ''SIGNED''')), 'ERR:42501');
    perform t.eq('intake: a signed-in parent cannot mark a QR lead converted', t.dml(parent, 'authenticated', format(qr, ', converted_to_enrollment', ', true')), 'ERR:42501');
    perform t.eq('intake: SUPER_ADMIN may record a REVIEWING MOU', t.dml(sa, 'authenticated', format(mou, ', status', ', ''REVIEWING''')), 'OK:1');
    insert into auth.mfa_factors (user_id, status) values (sa, 'verified');
    perform t.eq('intake: but not with a factor and only a password (aal1)', t.dml(sa, 'authenticated', format(mou, ', status', ', ''REVIEWING''')), 'ERR:42501');
    delete from auth.mfa_factors where user_id = sa;
  else
    perform t.eq('rolled back: a visitor can set the MOU status again', t.dml(null, 'anon', format(mou, ', status', ', ''SIGNED''')), 'OK:1');
  end if;
  delete from public.mou_requests where school_name = 'SEC95 School';
  delete from public.executive_appointments where school_name = 'SEC95 School';
  delete from public.qr_lead_captures where hub_slug = 'sec95-hub';

  -- ---------------------------------------------------------------- trigger functions: fixed search_path, still working
  perform t.eq('search_path: set_updated_at is ' || case when after then 'pinned' else 'unpinned again' end,
    (select coalesce(array_to_string(proconfig, ','), '<none>') from pg_proc where oid = 'app_private.set_updated_at()'::regprocedure),
    case when after then 'search_path=""' else '<none>' end);
  perform t.eq('search_path: reject_mutation is ' || case when after then 'pinned' else 'unpinned again' end,
    (select coalesce(array_to_string(proconfig, ','), '<none>') from pg_proc where oid = 'app_private.reject_mutation()'::regprocedure),
    case when after then 'search_path=""' else '<none>' end);
  update public.onboarding_leads set updated_at = '2000-01-01' where email = 'sec95@example.test';
  perform t.eq('search_path: set_updated_at still stamps the row', (select (updated_at > '2001-01-01')::text from public.onboarding_leads where email = 'sec95@example.test'), 'true');
  perform t.eq('setup: the audit trail has rows', ((select count(*) from public.audit_events) > 0)::text, 'true');
  perform t.eq('search_path: the audit trail is still append-only', t.dml(null, 'postgres', 'update public.audit_events set action = action'), 'ERR:42501');

  -- ---------------------------------------------------------------- public media bucket limits (kept by the rollback)
  perform t.eq('bucket: bsah-media is limited to 50 MB', (select file_size_limit::text from storage.buckets where id = 'bsah-media'), '52428800');
  perform t.eq('bucket: bsah-media takes only the media library''s types',
    (select array_to_string(allowed_mime_types, ',') from storage.buckets where id = 'bsah-media'),
    'image/png,image/jpeg,image/webp,image/avif,video/mp4,video/webm,model/gltf-binary');

  -- ---------------------------------------------------------------- data isolation and privilege escalation (evidence)
  perform t.aal('aal1');
  perform t.eq('isolation: a parent sees no other family''s applications', t.scalar(parent, 'authenticated', format('select count(*) from public.applications where applicant_id = %L', g)), '0');
  perform t.eq('isolation: a parent sees no other family''s children', t.scalar(parent, 'authenticated', format('select count(*) from public.guardian_children where guardian_id = %L', g)), '0');
  perform t.eq('isolation: a parent sees no other family''s documents', t.scalar(parent, 'authenticated', 'select count(*) from public.application_documents'), '0');
  perform t.eq('isolation: a parent sees no other family''s uploaded files', t.scalar(parent, 'authenticated',
    format($q$select count(*) from storage.objects where bucket_id = 'application-documents' and name like %L$q$, g::text || '/%')), '0');
  perform t.eq('isolation: a parent reads no enquiries', t.denied(t.scalar(parent, 'authenticated', 'select count(*) from public.onboarding_leads')), 'true');
  perform t.eq('isolation: a parent reads no audit trail', t.denied(t.scalar(parent, 'authenticated', 'select count(*) from public.audit_events')), 'true');
  perform t.eq('isolation: a parent reads no payment events', t.denied(t.scalar(parent, 'authenticated', 'select count(*) from public.payment_events')), 'true');
  perform t.eq('isolation: a visitor reads no applications', t.denied(t.scalar(null, 'anon', 'select count(*) from public.applications')), 'true');
  perform t.eq('isolation: a visitor reads no enquiries', t.denied(t.scalar(null, 'anon', 'select count(*) from public.onboarding_leads')), 'true');
  perform t.eq('isolation: a visitor reads no accounts', t.denied(t.scalar(null, 'anon', 'select count(*) from public.users')), 'true');
  perform t.eq('escalation: a parent cannot make themselves SUPER_ADMIN', t.dml(parent, 'authenticated', format($q$update public.users set role = 'SUPER_ADMIN' where id = %L$q$, parent)), 'ERR:42501');
  perform t.eq('escalation: a parent cannot move themselves to a hub', t.dml(parent, 'authenticated', format($q$update public.users set hub_id = gen_random_uuid() where id = %L$q$, parent)), 'ERR:42501');
  perform t.eq('escalation: a parent cannot review an application', t.scalar(parent, 'authenticated', format($q$select public.application_review(%L, 'approved', null)::text$q$, app)), 'ERR:42501');
  perform t.eq('escalation: a parent cannot enrol an application', t.scalar(parent, 'authenticated', format($q$select public.application_enrol(%L)::text$q$, app)), 'ERR:42501');
  perform t.eq('escalation: ADMISSIONS cannot activate a staff account', t.scalar(adm, 'authenticated', format($q$select public.application_activate_account(%L, 'INSTRUCTOR')::text$q$, app)), 'ERR:42501');
  perform t.eq('escalation: a visitor cannot run the staff helpers', t.scalar(null, 'anon', 'select app_private.is_super_admin()::text'), 'ERR:42501');

  perform t.aal(null);
  delete from public.onboarding_leads where email = 'sec95@example.test';
end $$;
select case when ok then 'PASS  ' else 'FAIL  ' end || name || case when ok then '' else '  (' || detail || ')' end
  from t.results where n > :start_n order by n;
