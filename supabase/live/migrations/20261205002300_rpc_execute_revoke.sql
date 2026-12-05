-- Server-only intake and rate-limit functions (security audit, 5 Dec 2026). Re-runnable, one transaction.
--
-- NOT APPLIED. Apply only when BOTH are true:
--   1. the website from branch security/audit-2026-12-05 (or later) is the live production deployment, because older code
--      calls these two functions with the publishable key and would lose its database rate limit and its lead record;
--   2. SUPABASE_SECRET_KEY is set for that production deployment (lib/supabase/rest.ts reads it; the code falls back to the
--      publishable key without it).
-- Check first: in the API logs, calls to /rest/v1/rpc/consume_rate_limit and /rest/v1/rpc/submit_lead_v2 must come with the
-- secret key (role service_role), and an enquiry form must still arrive.
-- Rollback: supabase/live/rollback/20261205002300_rpc_execute_revoke_rollback.sql. Replica test: tests/run_as_applied.sh (stage 96).
--
-- Why: both are SECURITY DEFINER and executable by anon (Supabase advisor 0028). With the publishable key anyone could write
-- lead rows directly, past the website's Turnstile check and per-visitor limit, or fill the limiter table with buckets.
-- The database's own callers (the intake rate-limit trigger, the passport and vote functions) run as the function owner and
-- keep working; only direct API calls by anon and signed-in users are refused.
begin;

do $$
begin
  if to_regprocedure('public.consume_rate_limit(text,integer,integer)') is null then
    raise exception 'public.consume_rate_limit is missing (20261023001000_website_layer.sql)';
  end if;
end $$;

revoke execute on function public.consume_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_rate_limit(text, integer, integer) to service_role;

do $$
declare f regprocedure := to_regprocedure('public.submit_lead_v2(public.lead_type,text,text,text,text,jsonb,text,boolean,jsonb,text)');
begin
  if f is not null then
    execute format('revoke execute on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end if;
end $$;

commit;
