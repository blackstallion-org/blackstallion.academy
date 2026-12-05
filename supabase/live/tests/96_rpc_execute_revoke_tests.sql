-- Server-only intake and rate-limit functions (20261205002300). Run by run_as_applied.sh once after the migration
-- (:'phase' = 'after') and once after its rollback (:'phase' = 'rolled-back'). THROWAWAY Postgres only.
select coalesce(max(n), 0) as start_n from t.results \gset
select set_config('t.phase', :'phase', false);
do $$
declare
  after boolean := current_setting('t.phase') = 'after';
  parent uuid := '00000000-0000-0000-0000-0000000000b1';
  lead text := $q$select (public.submit_lead_v2('cadet'::public.lead_type, 'parents', 'Sec Ninetysix', 'sec96@example.test', null, '{}'::jsonb, '2026-10-draft', true, '{}'::jsonb, %L)) ->> 'status'$q$;
  rate text := $q$select public.consume_rate_limit('lead:' || repeat('9', 40), 5, 600)::text$q$;
begin
  perform set_config('request.jwt.claims', '', true);
  delete from app_private.rate_limits;  -- a fresh window in this throwaway database
  if after then
    perform t.eq('rpc: a visitor cannot call the limiter directly', t.scalar(null, 'anon', rate), 'ERR:42501');
    perform t.eq('rpc: nor can a signed-in user', t.scalar(parent, 'authenticated', rate), 'ERR:42501');
    perform t.eq('rpc: the server (service role) can', t.scalar(null, 'service_role', rate), 'true');
    perform t.eq('rpc: a visitor cannot write an enquiry directly', t.scalar(null, 'anon', format(lead, 'sec96_anon_000000001')), 'ERR:42501');
    perform t.eq('rpc: nor can a signed-in user', t.scalar(parent, 'authenticated', format(lead, 'sec96_auth_000000001')), 'ERR:42501');
    perform t.eq('rpc: the server (service role) can write an enquiry', (t.scalar(null, 'service_role', format(lead, 'sec96_srv_0000000001')) not like 'ERR:%')::text, 'true');
  else
    perform t.eq('rolled back: a visitor can call the limiter again', (t.scalar(null, 'anon', rate) in ('true', 'false'))::text, 'true');
    perform t.eq('rolled back: a visitor can write an enquiry again', (t.scalar(null, 'anon', format(lead, 'sec96_anon_000000002')) not like 'ERR:%')::text, 'true');
    -- the state before 002300 (= the live project today): the server's secret-key calls from this branch already work
    perform t.eq('before the revoke: the server (service role) can call the limiter', t.scalar(null, 'service_role', rate), 'true');
    perform t.eq('before the revoke: the server (service role) can write an enquiry', (t.scalar(null, 'service_role', format(lead, 'sec96_srv_0000000002')) not like 'ERR:%')::text, 'true');
  end if;
  -- the database's own callers run as the function owner and are not affected
  perform t.eq('rpc: a visitor''s MOU request is still rate-limited and accepted (trigger path)', t.dml(null, 'anon',
    $q$insert into public.mou_requests (school_name, representative_name, email, phone_number) values ('SEC96 School', 'Rep', 'rep@example.test', '+91 98765 43210')$q$), 'OK:1');
  perform t.eq('rpc: the public passport check still answers visitors', (t.scalar(null, 'anon', $q$select public.verify_passport('BSAH-NONE-0000')::text$q$) not like 'ERR:%')::text, 'true');
  delete from public.mou_requests where school_name = 'SEC96 School';
  delete from public.onboarding_leads where email = 'sec96@example.test';
end $$;
select case when ok then 'PASS  ' else 'FAIL  ' end || name || case when ok then '' else '  (' || detail || ')' end
  from t.results where n > :start_n order by n;
