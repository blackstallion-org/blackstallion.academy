-- Student vote tests (1 Dec 2026): anonymous intake, refusals, duplicates, staff-only reads and the tally. THROWAWAY Postgres only.
-- Runs after 10_–50_ in the same database (reuses the t.* helpers and the 10_ fixtures).
select coalesce(max(n), 0) as start_n from t.results \gset
do $$
declare
  ops uuid := '00000000-0000-0000-0000-0000000000a1';
  ins uuid := '00000000-0000-0000-0000-0000000000b1';
  k1 text := 'vote_test_00000000000001';
begin
  perform t.eq('vote: anon stores a vote',
    t.scalar(null, 'anon', format($q$select public.submit_school_vote(true,'Synthetic School','Hyderabad','9',%L::jsonb,%L)->>'status'$q$,
      '{"utm_source":"meta","ip":"203.0.113.9","ua":"secret"}', k1)), 'stored');
  perform t.eq('vote: same key is a duplicate', t.scalar(null, 'anon', format($q$select public.submit_school_vote(true,'Synthetic School','Hyderabad','9','{}',%L)->>'status'$q$, k1)), 'duplicate');
  perform t.eq('vote: one row for the key', (select count(*)::text from public.school_votes where idempotency_key = k1), '1');
  perform t.eq('vote: attribution drops ip and user agent', (select (attribution ? 'ip' or attribution ? 'ua')::text from public.school_votes where idempotency_key = k1), 'false');
  perform t.eq('vote: attribution keeps utm', (select attribution->>'utm_source' from public.school_votes where idempotency_key = k1), 'meta');
  perform t.eq('vote: a second spelling of the same school', t.scalar(null, 'anon', $q$select public.submit_school_vote(false,'  synthetic school ','hyderabad','','{}','vote_test_00000000000002')->>'status'$q$), 'stored');

  perform t.eq('vote: null vote refused', t.scalar(null, 'anon', $q$select public.submit_school_vote(null,'Synthetic School','Hyderabad',null,'{}','vote_test_00000000000003')::text$q$), 'ERR:P0001');
  perform t.eq('vote: empty school refused', t.scalar(null, 'anon', $q$select public.submit_school_vote(true,' ','Hyderabad',null,'{}','vote_test_00000000000004')::text$q$), 'ERR:P0001');
  perform t.eq('vote: class 4 refused', t.scalar(null, 'anon', $q$select public.submit_school_vote(true,'Synthetic School','Hyderabad','4','{}','vote_test_00000000000005')::text$q$), 'ERR:P0001');
  perform t.eq('vote: bad key refused', t.scalar(null, 'anon', $q$select public.submit_school_vote(true,'Synthetic School','Hyderabad',null,'{}','short')::text$q$), 'ERR:P0001');

  perform t.eq('vote: anon cannot read votes', t.scalar(null, 'anon', 'select count(*) from public.school_votes'), 'ERR:42501');
  perform t.eq('vote: anon cannot read the tally', t.scalar(null, 'anon', 'select count(*) from public.school_vote_tally'), 'ERR:42501');
  perform t.eq('vote: anon cannot insert directly', t.dml(null, 'anon', $q$insert into public.school_votes (vote, school_name, city, idempotency_key) values (true,'X School','Y City','vote_test_00000000000009')$q$), 'ERR:42501');
  perform t.eq('vote: an instructor sees no votes', t.scalar(ins, 'authenticated', 'select count(*) from public.school_votes'), '0');
  perform t.eq('vote: operations staff read the votes', t.scalar(ops, 'authenticated', 'select count(*) from public.school_votes'), '2');
  perform t.eq('vote: the tally folds spellings into one school', t.scalar(ops, 'authenticated', $q$select yes || '/' || no from public.school_vote_tally where school = 'Synthetic School' and city = 'Hyderabad'$q$), '1/1');
end $$;

select case when ok then 'PASS' else 'FAIL' end || '  ' || name || case when ok then '' else '   [' || detail || ']' end as result
from t.results where n > :start_n order by n;
