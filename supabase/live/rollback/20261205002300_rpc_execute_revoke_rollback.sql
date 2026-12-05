-- Rollback of 20261205002300_rpc_execute_revoke.sql: anon and signed-in users may call the two functions directly again.
begin;
grant execute on function public.consume_rate_limit(text, integer, integer) to anon, authenticated;
do $$
declare f regprocedure := to_regprocedure('public.submit_lead_v2(public.lead_type,text,text,text,text,jsonb,text,boolean,jsonb,text)');
begin
  if f is not null then execute format('grant execute on function %s to anon, authenticated', f); end if;
end $$;
commit;
