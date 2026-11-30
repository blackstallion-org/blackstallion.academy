-- After the rollback of 20261130002000 (applied twice): everything it added is gone, what it must keep is kept.
-- THROWAWAY Postgres only.
select coalesce(max(n), 0) as start_n from t.results \gset
do $$ begin
  perform t.eq('rollback: the passport tables are gone', (select count(*)::text from pg_tables where schemaname = 'public'
    and tablename in ('passport_tokens', 'session_attendance', 'stall_cameras')), '0');
  perform t.eq('rollback: the public passport functions are gone', (select count(*)::text from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and proname in ('passport_token_status', 'claim_passport')), '0');
  perform t.eq('rollback: the private helpers and the generator are gone', (select count(*)::text from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'app_private' and proname in ('generate_passport_tokens', 'passport_random_chars', 'passport_client_key', 'passport_rate_ok', 'session_clip_cadet')), '0');
  perform t.eq('rollback: the rate-limit salt is gone', (to_regclass('app_private.passport_rate_salt') is null)::text, 'true');
  perform t.eq('rollback: its rate-limit counters are gone', (select count(*)::text from app_private.rate_limits where bucket like 'passport%'), '0');
  perform t.eq('rollback: the session-clips bucket is gone', (select count(*)::text from storage.buckets where id = 'session-clips'), '0');
  perform t.eq('rollback: the session-clips policies are gone', (select count(*)::text from pg_policies where schemaname = 'storage' and policyname like 'session-clips%'), '0');
  perform t.eq('rollback: school_hubs.city_code and its check are gone',
    ((select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'school_hubs' and column_name = 'city_code')
     + (select count(*) from pg_constraint where conname = 'school_hubs_city_code_format'))::text, '0');
  perform t.eq('rollback: school_hubs has exactly the snapshot columns again (001200 / 001800 can run)',
    (select count(*)::text from information_schema.columns where table_schema = 'public' and table_name = 'school_hubs'
       and column_name not in ('id', 'school_name', 'slug', 'architectural_tier', 'address', 'latitude', 'longitude',
                               'contact_email', 'revenue_share_percentage', 'is_active', 'created_at')), '0');
  perform t.eq('rollback: cadets created by claims are kept (operations records)',
    (select count(*)::text from public.cadets where passport_code in ('BSAH-HYD-26-8K4M9P', 'BSAH-BLR-26-BBBBB2')), '2');
  perform t.eq('rollback: their guardian_children records are kept',
    (select count(*)::text from public.guardian_children g join public.cadets c on c.id = g.cadet_id
      where c.passport_code in ('BSAH-HYD-26-8K4M9P', 'BSAH-BLR-26-BBBBB2')), '2');
  perform t.eq('rollback: the website layer and registration helpers it used are untouched',
    (to_regprocedure('public.consume_rate_limit(text,integer,integer)') is not null and to_regprocedure('app_private.is_super_admin()') is not null
     and to_regprocedure('app_private.audit(text,text,text,jsonb)') is not null)::text, 'true');
  perform t.eq('rollback: the other buckets are kept', (select count(*)::text from storage.buckets where id in ('session-videos', 'proof-photos', 'invoices', 'site-assets', 'website-assets', 'user-uploads', 'private-documents')), '7');
end $$;
select case when ok then 'PASS' else 'FAIL' end || '  ' || name || case when ok then '' else '   [' || detail || ']' end
from t.results where n > :start_n order by n;
