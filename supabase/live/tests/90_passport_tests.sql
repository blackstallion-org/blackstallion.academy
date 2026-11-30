-- Passport tokens, public seal, claim, attendance, clips and stall cameras (20261130002000). THROWAWAY Postgres only.
-- Fixtures live in their own id range (...0000000090xx users, ...9a0x hubs, ...9b0x horses, ...9c0x cameras); run.sh deletes
-- them after the rollback stage so the older checks see the data they expect. Hubs carry codenames, never real school names.
select coalesce(max(n), 0) as start_n from t.results \gset
do $$
declare
  hub_a uuid := '00000000-0000-0000-0000-000000009a01';
  hub_b uuid := '00000000-0000-0000-0000-000000009a02';
  hub_x uuid := '00000000-0000-0000-0000-000000009a03';  -- inactive
  horse_a uuid := '00000000-0000-0000-0000-000000009b01';
  horse_b uuid := '00000000-0000-0000-0000-000000009b02';
begin
  insert into public.school_hubs (id, school_name, slug, city_code, is_active) values
    (hub_a, 'Hub Alpha', 'pp-hub-alpha', 'HYD', true),
    (hub_b, 'Hub Bravo', 'pp-hub-bravo', 'BLR', true),
    (hub_x, 'Hub Closed', 'pp-hub-closed', null, false);
  insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data) values
    ('00000000-0000-0000-0000-000000009001', 'pp.parent.a@example.test', '{}', '{}'),                       -- full_name 'New User'
    ('00000000-0000-0000-0000-000000009002', 'pp.parent.b@example.test', '{"full_name":"Parent Bravo"}', '{}'),
    ('00000000-0000-0000-0000-000000009003', 'pp.coach.a@example.test', '{"full_name":"Coach Alpha"}', '{"role":"INSTRUCTOR"}'),
    ('00000000-0000-0000-0000-000000009004', 'pp.coach.b@example.test', '{"full_name":"Coach Bravo"}', '{"role":"INSTRUCTOR"}'),
    ('00000000-0000-0000-0000-000000009005', 'pp.school.a@example.test', '{"full_name":"School Alpha"}', '{"role":"SCHOOL_ADMIN"}'),
    ('00000000-0000-0000-0000-000000009006', 'pp.groom.b@example.test', '{"full_name":"Groom Bravo"}', '{"role":"GROOM"}'),
    ('00000000-0000-0000-0000-000000009007', 'pp.parent.c@example.test', '{"full_name":"Parent Charlie"}', '{}');
  update public.users set hub_id = hub_a where id in ('00000000-0000-0000-0000-000000009003', '00000000-0000-0000-0000-000000009005');
  update public.users set hub_id = hub_b where id in ('00000000-0000-0000-0000-000000009004', '00000000-0000-0000-0000-000000009006');
  insert into public.equine_fleet (id, hub_id, name, microchip_iso_id) values
    (horse_a, hub_a, 'Alpha Mare', 'PP-CHIP-A'), (horse_b, hub_b, 'Bravo Colt', 'PP-CHIP-B');
  insert into public.stall_cameras (id, horse_id, hub_id, stream_path) values
    ('00000000-0000-0000-0000-000000009c01', horse_a, hub_a, 'pp-hub-alpha/stall-01'),
    ('00000000-0000-0000-0000-000000009c02', horse_b, hub_b, 'pp-hub-bravo/stall-01');
end $$;

do $$
declare
  admin uuid := '00000000-0000-0000-0000-0000000000a1';
  pa uuid := '00000000-0000-0000-0000-000000009001';
  pb uuid := '00000000-0000-0000-0000-000000009002';
  ia uuid := '00000000-0000-0000-0000-000000009003';
  ib uuid := '00000000-0000-0000-0000-000000009004';
  sa uuid := '00000000-0000-0000-0000-000000009005';
  gb uuid := '00000000-0000-0000-0000-000000009006';
  pc uuid := '00000000-0000-0000-0000-000000009007';
  hub_a uuid := '00000000-0000-0000-0000-000000009a01';
  hub_b uuid := '00000000-0000-0000-0000-000000009a02';
  hub_x uuid := '00000000-0000-0000-0000-000000009a03';
  horse_a uuid := '00000000-0000-0000-0000-000000009b01';
  horse_b uuid := '00000000-0000-0000-0000-000000009b02';
  ins text := $q$insert into public.passport_tokens (token_code, kind, batch_code) values (%L, %L, 'PP-TEST')$q$;
  claim text := $q$select public.claim_passport(%L, %L, %L, %L::date, %L::uuid, %L)::text$q$;
  att text := $q$insert into public.session_attendance (cadet_id, instructor_id, hub_id, horse_id) values (%L, %L, %L, %L)$q$;
  obj text := $q$insert into storage.objects (bucket_id, name) values ('session-clips', %L)$q$;
  r text; seal jsonb; cad_a uuid; cad_b uuid; other_cadet uuid; att_a uuid; i int; ok int;
  clip_a text; clip_b text;
begin
  -- ---------------------------------------------------------------- shape
  perform t.eq('tables: passport_tokens, session_attendance, stall_cameras exist with RLS on',
    (select string_agg(relname || '=' || relrowsecurity, ',' order by relname) from pg_class
      where oid in ('public.passport_tokens'::regclass, 'public.session_attendance'::regclass, 'public.stall_cameras'::regclass)),
    'passport_tokens=true,session_attendance=true,stall_cameras=true');
  perform t.eq('city_code: three capitals accepted', t.dml(null, 'postgres', format($q$update public.school_hubs set city_code = 'HYD' where id = %L$q$, hub_a)), 'OK:1');
  perform t.eq('city_code: lower case refused', t.dml(null, 'postgres', format($q$update public.school_hubs set city_code = 'hyd' where id = %L$q$, hub_a)), 'ERR:23514');
  perform t.eq('city_code: four letters refused', t.dml(null, 'postgres', format($q$update public.school_hubs set city_code = 'HYDE' where id = %L$q$, hub_a)), 'ERR:23514');

  -- ---------------------------------------------------------------- token check constraint
  perform t.eq('code: BSAH-HYD-26-8K4M9P accepted', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9P', 'CADET')), 'OK:1');
  perform t.eq('code: BSAH-DEMO-26-7M2K accepted as DEMO', t.dml(null, 'postgres', format(ins, 'BSAH-DEMO-26-7M2K', 'DEMO')), 'OK:1');
  perform t.eq('code: letter O refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9O', 'CADET')), 'ERR:23514');
  perform t.eq('code: digit 0 refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M90', 'CADET')), 'ERR:23514');
  perform t.eq('code: digit 1 refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M91', 'CADET')), 'ERR:23514');
  perform t.eq('code: letter I refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9I', 'CADET')), 'ERR:23514');
  perform t.eq('code: letter L refused (L is not in the alphabet)', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9L', 'CADET')), 'ERR:23514');
  perform t.eq('code: demo with O refused', t.dml(null, 'postgres', format(ins, 'BSAH-DEMO-26-7M2O', 'DEMO')), 'ERR:23514');
  perform t.eq('code: five-character cadet suffix refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9', 'CADET')), 'ERR:23514');
  perform t.eq('code: seven-character cadet suffix refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9PQ', 'CADET')), 'ERR:23514');
  perform t.eq('code: three-character demo suffix refused', t.dml(null, 'postgres', format(ins, 'BSAH-DEMO-26-7M2', 'DEMO')), 'ERR:23514');
  perform t.eq('code: five-character demo suffix refused', t.dml(null, 'postgres', format(ins, 'BSAH-DEMO-26-7M2KQ', 'DEMO')), 'ERR:23514');
  perform t.eq('code: lower case refused', t.dml(null, 'postgres', format(ins, 'bsah-hyd-26-8k4m9q', 'CADET')), 'ERR:23514');
  perform t.eq('code: two-letter city refused', t.dml(null, 'postgres', format(ins, 'BSAH-HY-26-8K4M9Q', 'CADET')), 'ERR:23514');
  perform t.eq('code: three-digit year refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-260-8K4M9Q', 'CADET')), 'ERR:23514');
  perform t.eq('kind: a DEMO code filed as CADET is refused', t.dml(null, 'postgres', format(ins, 'BSAH-DEMO-26-7M2Q', 'CADET')), 'ERR:23514');
  perform t.eq('kind: a cadet code filed as DEMO is refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9Q', 'DEMO')), 'ERR:23514');
  perform t.eq('kind: only CADET or DEMO', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9Q', 'VIP')), 'ERR:23514');
  perform t.eq('unique: the same code twice is refused', t.dml(null, 'postgres', format(ins, 'BSAH-HYD-26-8K4M9P', 'CADET')), 'ERR:23505');
  perform t.eq('status: DEMO cards are never CLAIMED', t.dml(null, 'postgres', format(
    $q$update public.passport_tokens set status = 'CLAIMED', cadet_id = (select id from public.cadets where passport_code = 'BSAH-TEST-0001'), claimed_at = now() where token_code = 'BSAH-DEMO-26-7M2K'$q$)), 'ERR:23514');
  perform t.eq('status: CLAIMED needs a cadet and a claim time', t.dml(null, 'postgres',
    $q$update public.passport_tokens set status = 'CLAIMED' where token_code = 'BSAH-HYD-26-8K4M9P'$q$), 'ERR:23514');
  perform t.eq('status: an unknown status is refused', t.dml(null, 'postgres',
    $q$update public.passport_tokens set status = 'LOST' where token_code = 'BSAH-HYD-26-8K4M9P'$q$), 'ERR:23514');
  -- more cards for the claim tests
  insert into public.passport_tokens (token_code, kind, batch_code, status) values ('BSAH-HYD-26-RRRRR2', 'CADET', 'PP-TEST', 'REVOKED');
  insert into public.passport_tokens (token_code, kind, batch_code, school_hub_id, assigned_horse_id)
    values ('BSAH-BLR-26-BBBBB2', 'CADET', 'PP-TEST', hub_b, horse_b), ('BSAH-BLR-26-MMMMM2', 'CADET', 'PP-TEST', hub_b, null);

  -- ---------------------------------------------------------------- generator
  perform t.eq('generator: SUPER_ADMIN gets 25 unique, valid cadet codes',
    t.scalar(admin, 'authenticated', $q$select count(distinct c) || '/' || count(*) || '/' || bool_and(c ~ '^BSAH-HYD-26-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$') from app_private.generate_passport_tokens('hyd', 26, 25, 'PP-GEN-1') c$q$),
    '25/25/true');
  perform t.eq('generator: the 25 codes are stored as UNCLAIMED cadet cards of that batch',
    (select count(*) || '/' || bool_and(status = 'UNCLAIMED' and kind = 'CADET' and school_hub_id is null) from public.passport_tokens where batch_code = 'PP-GEN-1'), '25/true');
  perform t.eq('generator: DEMO codes are BSAH-DEMO-<YY>-XXXX',
    t.scalar(admin, 'authenticated', $q$select count(distinct c) || '/' || bool_and(c ~ '^BSAH-DEMO-07-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$') from app_private.generate_passport_tokens(null, 7, 5, 'PP-DEMO-1', 'DEMO') c$q$),
    '5/true');
  perform t.eq('generator: the city defaults to the hub''s city_code and the cards are bound to the hub',
    t.scalar(admin, 'authenticated', format($q$select count(*) || '/' || bool_and(c like 'BSAH-HYD-26-%%') from app_private.generate_passport_tokens(null, 26, 3, 'PP-GEN-A', 'CADET', %L) c$q$, hub_a)),
    '3/true');
  perform t.eq('generator: hub-bound cards carry the hub', (select count(*)::text from public.passport_tokens where batch_code = 'PP-GEN-A' and school_hub_id = hub_a), '3');
  perform t.eq('generator: the owner (SQL editor) may run it', t.scalar(null, 'postgres', $q$select count(*) from app_private.generate_passport_tokens('BLR', 26, 2, 'PP-GEN-OWNER')$q$), '2');
  perform t.eq('generator: the service role has no grant on app_private (not exposed through the API)', t.scalar(null, 'service_role', $q$select count(*) from app_private.generate_passport_tokens('BLR', 26, 1, 'PP-GEN-SVC')$q$), 'ERR:42501');
  perform t.eq('generator: a parent is refused', t.scalar(pa, 'authenticated', $q$select count(*) from app_private.generate_passport_tokens('HYD', 26, 1, 'PP-X')$q$), 'ERR:42501');
  perform t.eq('generator: an instructor is refused', t.scalar(ia, 'authenticated', $q$select count(*) from app_private.generate_passport_tokens('HYD', 26, 1, 'PP-X')$q$), 'ERR:42501');
  perform t.eq('generator: anon is refused', t.scalar(null, 'anon', $q$select count(*) from app_private.generate_passport_tokens('HYD', 26, 1, 'PP-X')$q$), 'ERR:42501');
  perform t.eq('generator: count 0 is refused', t.scalar(admin, 'authenticated', $q$select count(*) from app_private.generate_passport_tokens('HYD', 26, 0, 'PP-X')$q$), 'ERR:22023');
  perform t.eq('generator: count 5001 is refused', t.scalar(admin, 'authenticated', $q$select count(*) from app_private.generate_passport_tokens('HYD', 26, 5001, 'PP-X')$q$), 'ERR:22023');
  perform t.eq('generator: a cadet batch without a city is refused', t.scalar(admin, 'authenticated', $q$select count(*) from app_private.generate_passport_tokens(null, 26, 1, 'PP-X')$q$), 'ERR:22023');
  perform t.eq('generator: a malformed batch code is refused', t.scalar(admin, 'authenticated', $q$select count(*) from app_private.generate_passport_tokens('HYD', 26, 1, 'bad batch!')$q$), 'ERR:22023');
  perform t.eq('generator: refused calls stored nothing', (select count(*)::text from public.passport_tokens where batch_code in ('PP-X', 'PP-GEN-SVC')), '0');
  perform t.eq('generator: every stored code uses the 31-character alphabet only',
    (select count(*)::text from public.passport_tokens where split_part(token_code, '-', 4) ~ '[01ILO]'), '0');

  -- ---------------------------------------------------------------- public status (the /p/ page)
  perform t.eq('status: unknown code', t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-HYD-26-ZZZZZZ')::text$q$), '{"status": "UNKNOWN"}');
  perform t.eq('status: malformed code', t.scalar(null, 'anon', $q$select public.passport_token_status('x'' or 1=1 --')::text$q$), '{"status": "UNKNOWN"}');
  perform t.eq('status: null code', t.scalar(null, 'anon', $q$select public.passport_token_status(null)::text$q$), '{"status": "UNKNOWN"}');
  perform t.eq('status: unclaimed card (any case, surrounding spaces)', t.scalar(null, 'anon', $q$select public.passport_token_status('  bsah-hyd-26-8k4m9p ')::text$q$), '{"kind": "CADET", "status": "UNCLAIMED"}');
  perform t.eq('status: demo card', t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-DEMO-26-7M2K')::text$q$), '{"kind": "DEMO", "status": "UNCLAIMED"}');
  perform t.eq('status: revoked card', t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-HYD-26-RRRRR2')::text$q$), '{"kind": "CADET", "status": "REVOKED"}');
  update public.site_settings set value = 'false' where key = 'verify_public';
  perform t.eq('status: switched off by site_settings', t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-HYD-26-8K4M9P')::text$q$), '{"status": "UNAVAILABLE"}');
  update public.site_settings set value = 'true' where key = 'verify_public';
  perform t.eq('status: anon may call it, the generator and claim stay closed',
    (has_function_privilege('anon', 'public.passport_token_status(text)', 'execute')
     and not has_function_privilege('anon', 'public.claim_passport(text,text,text,date,uuid,text)', 'execute')
     and not has_function_privilege('anon', 'app_private.generate_passport_tokens(text,integer,integer,text,text,uuid)', 'execute'))::text, 'true');

  -- ---------------------------------------------------------------- claim
  perform t.eq('claim: anon is refused', t.scalar(null, 'anon', format(claim, 'BSAH-HYD-26-8K4M9P', 'Veer', 'Singh', '2015-04-02', hub_a, 'Meera Rao')), 'ERR:42501');
  perform t.eq('claim: a session without a user is refused', t.scalar(null, 'authenticated', format(claim, 'BSAH-HYD-26-8K4M9P', 'Veer', 'Singh', '2015-04-02', hub_a, 'Meera Rao')), 'ERR:42501');
  perform t.eq('claim: staff accounts cannot claim', t.scalar(ia, 'authenticated', format(claim, 'BSAH-HYD-26-8K4M9P', 'Veer', 'Singh', '2015-04-02', hub_a, 'x')), '{"ok": false, "error": "PARENT_ACCOUNT_REQUIRED"}');
  perform t.eq('claim: a blank first name is refused', t.scalar(pa, 'authenticated', format(claim, 'BSAH-HYD-26-8K4M9P', '  ', 'Singh', '2015-04-02', hub_a, 'Meera Rao')), '{"ok": false, "error": "INVALID_INPUT"}');
  perform t.eq('claim: a date of birth in the future is refused', t.scalar(pa, 'authenticated', format(claim, 'BSAH-HYD-26-8K4M9P', 'Veer', 'Singh', (current_date + 1)::text, hub_a, 'Meera Rao')), '{"ok": false, "error": "INVALID_INPUT"}');
  perform t.eq('claim: an inactive hub is refused', t.scalar(pa, 'authenticated', format(claim, 'BSAH-HYD-26-8K4M9P', 'Veer', 'Singh', '2015-04-02', hub_x, 'Meera Rao')), '{"ok": false, "error": "HUB_INVALID"}');
  r := t.scalar(pa, 'authenticated', format(claim, ' bsah-hyd-26-8k4m9p', 'Veer', 'Singh', '2015-04-02', hub_a, 'Meera Rao'));
  perform t.eq('claim: the guardian claims an unclaimed card', case when r like '{%' then (r::jsonb ->> 'ok') || '/' || (r::jsonb ? 'cadet_id')::text else r end, 'true/true');
  select id into cad_a from public.cadets where passport_code = 'BSAH-HYD-26-8K4M9P';
  perform t.eq('claim: returns the new cadet id', case when r like '{%' then r::jsonb ->> 'cadet_id' else r end, cad_a::text);
  perform t.eq('claim: the cadet carries the card code as passport_code, the guardian as parent, the hub, the default rank',
    (select parent_id || '/' || hub_id || '/' || first_name || ' ' || last_name || '/' || current_rank from public.cadets where id = cad_a),
    pa || '/' || hub_a || '/Veer Singh/CADET_SQUIRE');
  perform t.eq('claim: the card is CLAIMED, bound to the cadet and the hub, with a claim time',
    (select status || '/' || (cadet_id = cad_a) || '/' || (school_hub_id = hub_a) || '/' || (claimed_at is not null) from public.passport_tokens where token_code = 'BSAH-HYD-26-8K4M9P'),
    'CLAIMED/true/true/true');
  perform t.eq('claim: a guardian_children record links the child (date of birth kept there)',
    (select count(*)::text from public.guardian_children where guardian_id = pa and cadet_id = cad_a and date_of_birth = '2015-04-02' and first_name = 'Veer'), '1');
  perform t.eq('claim: the guardian''s empty name is filled in', (select full_name from public.users where id = pa), 'Meera Rao');
  perform t.eq('claim: a second claim of the same card is refused', t.scalar(pb, 'authenticated', format(claim, 'BSAH-HYD-26-8K4M9P', 'Other', 'Child', '2014-01-01', hub_a, 'x')), '{"ok": false, "error": "ALREADY_CLAIMED"}');
  perform t.eq('claim: the same guardian cannot claim it twice either', t.scalar(pa, 'authenticated', format(claim, 'BSAH-HYD-26-8K4M9P', 'Veer', 'Singh', '2015-04-02', hub_a, 'x')), '{"ok": false, "error": "ALREADY_CLAIMED"}');
  perform t.eq('claim: a DEMO card is refused', t.scalar(pb, 'authenticated', format(claim, 'BSAH-DEMO-26-7M2K', 'Kabir', 'Das', '2014-06-01', hub_b, 'x')), '{"ok": false, "error": "DEMO_TOKEN"}');
  perform t.eq('claim: a REVOKED card is refused', t.scalar(pb, 'authenticated', format(claim, 'BSAH-HYD-26-RRRRR2', 'Kabir', 'Das', '2014-06-01', hub_b, 'x')), '{"ok": false, "error": "REVOKED"}');
  perform t.eq('claim: an unknown card is refused', t.scalar(pb, 'authenticated', format(claim, 'BSAH-BLR-26-ZZZZZZ', 'Kabir', 'Das', '2014-06-01', hub_b, 'x')), '{"ok": false, "error": "UNKNOWN_TOKEN"}');
  perform t.eq('claim: a card printed for another hub is refused', t.scalar(pb, 'authenticated', format(claim, 'BSAH-BLR-26-MMMMM2', 'Kabir', 'Das', '2014-06-01', hub_a, 'x')), '{"ok": false, "error": "HUB_MISMATCH"}');
  perform t.dml(null, 'postgres', $q$insert into public.passport_tokens (token_code, kind, batch_code) values ('BSAH-BLR-26-CCCCC2', 'CADET', 'PP-CITY')$q$);
  perform t.eq('claim: a card of another city is refused at a hub with a city code, even when printed without a hub', t.scalar(pb, 'authenticated', format(claim, 'BSAH-BLR-26-CCCCC2', 'Kabir', 'Das', '2014-06-01', hub_a, 'x')), '{"ok": false, "error": "HUB_MISMATCH"}');
  perform t.dml(null, 'postgres', $q$delete from public.passport_tokens where token_code = 'BSAH-BLR-26-CCCCC2'$q$);
  perform t.eq('claim: refused claims changed nothing', (select count(*)::text from public.passport_tokens where status = 'CLAIMED'), '1');
  r := t.scalar(pb, 'authenticated', format(claim, 'BSAH-BLR-26-BBBBB2', 'Kabir', 'Das', '2014-06-01', hub_b, 'Someone Else'));
  perform t.eq('claim: a second family claims their own card', case when r like '{%' then r::jsonb ->> 'ok' else r end, 'true');
  select id into cad_b from public.cadets where passport_code = 'BSAH-BLR-26-BBBBB2';
  perform t.eq('claim: the horse printed on the card is assigned', (select assigned_horse_id::text from public.cadets where id = cad_b), horse_b::text);
  perform t.eq('claim: a guardian name that is already set is kept', (select full_name from public.users where id = pb), 'Parent Bravo');
  perform t.eq('claim: the guardian cannot write passport_tokens directly', t.dml(pb, 'authenticated', $q$update public.passport_tokens set status = 'UNCLAIMED', cadet_id = null, claimed_at = null$q$), 'OK:0');
  perform t.eq('claim: nor mint a card', t.dml(pb, 'authenticated', $q$insert into public.passport_tokens (token_code, kind, batch_code) values ('BSAH-BLR-26-QQQQQ2', 'CADET', 'X')$q$), 'ERR:42501');
  ok := 0;
  for i in 1..10 loop
    if t.scalar(pc, 'authenticated', format(claim, 'BSAH-BLR-26-ZZZZZ' || substr('ABCDEFGHJK', i, 1), 'A', 'B', '2014-06-01', hub_b, 'x')) = '{"ok": false, "error": "UNKNOWN_TOKEN"}' then ok := ok + 1; end if;
  end loop;
  perform t.eq('claim: ten guesses are answered', ok::text, '10');
  perform t.eq('claim: the eleventh guess within the hour is rate limited', t.scalar(pc, 'authenticated', format(claim, 'BSAH-BLR-26-BBBBB2', 'A', 'B', '2014-06-01', hub_b, 'x')), '{"ok": false, "error": "RATE_LIMITED"}');

  -- ---------------------------------------------------------------- the claimed seal
  update public.cadets set assigned_horse_id = horse_a where id = cad_a;
  insert into public.training_sessions (cadet_id, instructor_id, horse_id) values (cad_a, ia, horse_a), (cad_a, ia, horse_a);
  r := t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-HYD-26-8K4M9P')::text$q$);
  seal := case when r like '{%' then r::jsonb else jsonb_build_object('error', r) end;
  perform t.eq('seal: exactly the public keys, nothing else',
    (select string_agg(k, ',' order by k) from jsonb_object_keys(seal) k),
    'efi_registered,first_name,hub_slug,kind,last_initial,rank,riding_hours,status');
  perform t.eq('seal: first name, last initial, rank, hub',
    seal ->> 'status' || '/' || (seal ->> 'first_name') || '/' || (seal ->> 'last_initial') || '/' || (seal ->> 'rank') || '/' || (seal ->> 'hub_slug'),
    'CLAIMED/Veer/S/CADET_SQUIRE/pp-hub-alpha');
  perform t.eq('seal: riding hours = sessions x 45 min', seal ->> 'riding_hours', '1.50');
  perform t.eq('seal: not EFI registered yet', seal ->> 'efi_registered', 'false');
  perform t.eq('seal: no surname, date of birth, guardian, e-mail or phone in it',
    (seal::text not like '%Singh%' and seal::text not like '%2015%' and seal::text not like '%Meera%' and seal::text not like '%@%'
     and seal::text not like '%' || pa || '%' and seal::text not like '%' || cad_a || '%')::text, 'true');
  update public.cadets set efi_registration_id = 'EFI-TEST-1' where id = cad_a;
  perform t.eq('seal: EFI registration shows as a yes/no only',
    t.scalar(null, 'anon', $q$select (public.passport_token_status('BSAH-HYD-26-8K4M9P') ->> 'efi_registered') || '/' || (public.passport_token_status('BSAH-HYD-26-8K4M9P')::text like '%EFI-TEST%')$q$), 'true/false');
  -- per-client ceiling: 1000 lookups per 10 minutes from one address, then RATE_LIMITED; another address is unaffected (the website limits each visitor more tightly)
  perform t.client('{"x-forwarded-for":"203.0.113.7, 10.0.0.1"}');
  ok := 0;
  for i in 1..1000 loop
    if t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-HYD-26-ZZZZZZ') ->> 'status'$q$) = 'UNKNOWN' then ok := ok + 1; end if;
  end loop;
  perform t.eq('status: 1000 lookups from one address are answered', ok::text, '1000');
  perform t.eq('status: the 1001st is rate limited', t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-HYD-26-8K4M9P')::text$q$), '{"status": "RATE_LIMITED"}');
  perform t.client('{"cf-connecting-ip":"198.51.100.20"}');
  perform t.eq('status: another address still gets answers', t.scalar(null, 'anon', $q$select public.passport_token_status('BSAH-HYD-26-8K4M9P') ->> 'status'$q$), 'CLAIMED');
  perform t.client(null);

  -- ---------------------------------------------------------------- who reads passport_tokens
  perform t.eq('tokens: anon has no access at all', t.scalar(null, 'anon', 'select count(*) from public.passport_tokens'), 'ERR:42501');
  perform t.eq('tokens: a parent sees only their own child''s card', t.scalar(pa, 'authenticated', 'select string_agg(token_code, '','') from public.passport_tokens'), 'BSAH-HYD-26-8K4M9P');
  perform t.eq('tokens: the other parent sees only theirs', t.scalar(pb, 'authenticated', 'select string_agg(token_code, '','') from public.passport_tokens'), 'BSAH-BLR-26-BBBBB2');
  perform t.eq('tokens: a parent without a claim sees none', t.scalar(pc, 'authenticated', 'select count(*) from public.passport_tokens'), '0');
  perform t.eq('tokens: an instructor sees their hub''s cards',
    t.scalar(ia, 'authenticated', 'select count(*) from public.passport_tokens'), (select count(*)::text from public.passport_tokens where school_hub_id = hub_a));
  perform t.eq('tokens: an instructor sees no card of another hub', t.scalar(ia, 'authenticated', format('select count(*) from public.passport_tokens where school_hub_id is distinct from %L', hub_a)), '0');
  perform t.eq('tokens: a school admin sees their hub''s cards', t.scalar(sa, 'authenticated', format('select count(*) from public.passport_tokens where school_hub_id = %L', hub_a)), '4');
  perform t.eq('tokens: a groom sees none', t.scalar(gb, 'authenticated', 'select count(*) from public.passport_tokens'), '0');
  perform t.eq('tokens: SUPER_ADMIN sees every card', t.scalar(admin, 'authenticated', 'select count(*) from public.passport_tokens'), (select count(*)::text from public.passport_tokens));
  perform t.eq('tokens: SUPER_ADMIN can revoke a card', t.dml(admin, 'authenticated', $q$update public.passport_tokens set status = 'REVOKED' where token_code = 'BSAH-BLR-26-MMMMM2'$q$), 'OK:1');

  -- ---------------------------------------------------------------- session attendance
  perform t.eq('attendance: anon has no access at all', t.scalar(null, 'anon', 'select count(*) from public.session_attendance'), 'ERR:42501');
  perform t.eq('attendance: an instructor logs a cadet of their own hub', t.dml(ia, 'authenticated', format(att, cad_a, ia, hub_a, horse_a)), 'OK:1');
  perform t.eq('attendance: instructor_id defaults to the caller', t.dml(ia, 'authenticated', format($q$insert into public.session_attendance (cadet_id, hub_id) values (%L, %L)$q$, cad_a, hub_a)), 'OK:1');
  perform t.eq('attendance: instructor of hub A cannot log a hub-B cadet (filed under hub A)', t.dml(ia, 'authenticated', format(att, cad_b, ia, hub_a, null)), 'ERR:42501');
  perform t.eq('attendance: nor filed under hub B', t.dml(ia, 'authenticated', format(att, cad_b, ia, hub_b, null)), 'ERR:42501');
  perform t.eq('attendance: nor in another instructor''s name', t.dml(ia, 'authenticated', format(att, cad_a, ib, hub_a, null)), 'ERR:42501');
  perform t.eq('attendance: nor with a horse of another hub', t.dml(ia, 'authenticated', format(att, cad_a, ia, hub_a, horse_b)), 'ERR:42501');
  perform t.eq('attendance: a school admin cannot log', t.dml(sa, 'authenticated', format(att, cad_a, sa, hub_a, null)), 'ERR:42501');
  perform t.eq('attendance: a parent cannot log', t.dml(pa, 'authenticated', format(att, cad_a, pa, hub_a, null)), 'ERR:42501');
  perform t.eq('attendance: instructor of hub B logs their own cadet', t.dml(ib, 'authenticated', format(att, cad_b, ib, hub_b, horse_b)), 'OK:1');
  perform t.eq('attendance: parent A sees only their child''s rows', t.scalar(pa, 'authenticated', format('select count(*) || ''/'' || bool_and(cadet_id = %L) from public.session_attendance', cad_a)), '2/true');
  perform t.eq('attendance: parent B sees only their child''s row', t.scalar(pb, 'authenticated', format('select count(*) || ''/'' || bool_and(cadet_id = %L) from public.session_attendance', cad_b)), '1/true');
  perform t.eq('attendance: a parent without a cadet sees none', t.scalar(pc, 'authenticated', 'select count(*) from public.session_attendance'), '0');
  perform t.eq('attendance: instructor A sees hub A only', t.scalar(ia, 'authenticated', 'select count(*) from public.session_attendance'), '2');
  perform t.eq('attendance: school admin A sees hub A only', t.scalar(sa, 'authenticated', 'select count(*) from public.session_attendance'), '2');
  perform t.eq('attendance: instructor B sees hub B only', t.scalar(ib, 'authenticated', 'select count(*) from public.session_attendance'), '1');
  perform t.eq('attendance: a groom sees none', t.scalar(gb, 'authenticated', 'select count(*) from public.session_attendance'), '0');
  perform t.eq('attendance: SUPER_ADMIN sees all', t.scalar(admin, 'authenticated', 'select count(*) from public.session_attendance'), '3');
  select id into att_a from public.session_attendance where cadet_id = cad_a and horse_id is not null;
  clip_a := 'cadets/' || cad_a || '/sessions/' || gen_random_uuid() || '.mp4';
  clip_b := 'cadets/' || cad_b || '/sessions/' || gen_random_uuid() || '.mp4';
  perform t.eq('attendance: the instructor marks a clip as pending upload', t.dml(ia, 'authenticated', format($q$update public.session_attendance set clip_path = %L, clip_status = 'PENDING_UPLOAD' where id = %L$q$, clip_a, att_a)), 'OK:1');
  perform t.eq('attendance: a clip path under another cadet is refused', t.dml(ia, 'authenticated', format($q$update public.session_attendance set clip_path = %L where id = %L$q$, clip_b, att_a)), 'ERR:23514');
  perform t.eq('attendance: a malformed clip path is refused', t.dml(null, 'postgres', format($q$update public.session_attendance set clip_path = %L where id = %L$q$, 'cadets/' || cad_a || '/sessions/../x.mp4', att_a)), 'ERR:23514');
  perform t.eq('attendance: a clip status needs a clip path', t.dml(null, 'postgres', format($q$insert into public.session_attendance (cadet_id, instructor_id, hub_id, clip_status) values (%L, %L, %L, 'UPLOADED')$q$, cad_a, ia, hub_a)), 'ERR:23514');
  perform t.eq('attendance: an unknown clip status is refused', t.dml(ia, 'authenticated', format($q$update public.session_attendance set clip_status = 'LOST' where id = %L$q$, att_a)), 'ERR:23514');
  perform t.eq('attendance: instructor A cannot touch hub B''s row', t.dml(ia, 'authenticated', format($q$update public.session_attendance set clip_status = 'NONE' where cadet_id = %L$q$, cad_b)), 'OK:0');
  perform t.eq('attendance: instructor A cannot move their row to a hub-B cadet', t.dml(ia, 'authenticated', format($q$update public.session_attendance set cadet_id = %L, hub_id = %L, clip_path = null, clip_status = 'NONE' where id = %L$q$, cad_b, hub_b, att_a)), 'ERR:42501');
  perform t.eq('attendance: a parent cannot change a row', t.dml(pa, 'authenticated', $q$update public.session_attendance set clip_status = 'NONE', clip_path = null$q$), 'OK:0');
  perform t.eq('attendance: an instructor cannot delete', t.dml(ia, 'authenticated', 'delete from public.session_attendance'), 'OK:0');

  -- ---------------------------------------------------------------- session-clips bucket
  perform t.eq('clips: bucket private, 8 MB, MP4 only',
    (select (not public and file_size_limit = 8388608 and allowed_mime_types = array['video/mp4'])::text from storage.buckets where id = 'session-clips'), 'true');
  perform t.eq('clips: instructor uploads a clip for a cadet of their hub', t.dml(ia, 'authenticated', format(obj, clip_a)), 'OK:1');
  perform t.eq('clips: instructor A cannot upload for a hub-B cadet', t.dml(ia, 'authenticated', format(obj, clip_b)), 'ERR:42501');
  perform t.eq('clips: a path outside cadets/<id>/sessions/<id>.mp4 is refused', t.dml(ia, 'authenticated', format(obj, 'cadets/' || cad_a || '/' || gen_random_uuid() || '.mp4')), 'ERR:42501');
  perform t.eq('clips: a .mov name is refused', t.dml(ia, 'authenticated', format(obj, 'cadets/' || cad_a || '/sessions/' || gen_random_uuid() || '.mov')), 'ERR:42501');
  perform t.eq('clips: a traversal path is refused', t.dml(ia, 'authenticated', format(obj, 'cadets/' || cad_a || '/sessions/../' || gen_random_uuid() || '.mp4')), 'ERR:42501');
  perform t.eq('clips: a school admin cannot upload', t.dml(sa, 'authenticated', format(obj, 'cadets/' || cad_a || '/sessions/' || gen_random_uuid() || '.mp4')), 'ERR:42501');
  perform t.eq('clips: a parent cannot upload', t.dml(pa, 'authenticated', format(obj, 'cadets/' || cad_a || '/sessions/' || gen_random_uuid() || '.mp4')), 'ERR:42501');
  perform t.eq('clips: instructor B uploads for their own cadet', t.dml(ib, 'authenticated', format(obj, clip_b)), 'OK:1');
  perform t.eq('clips: parent A reads only their child''s clip', t.scalar(pa, 'authenticated', $q$select string_agg(name, ',') from storage.objects where bucket_id = 'session-clips'$q$), clip_a);
  perform t.eq('clips: parent B reads only their child''s clip', t.scalar(pb, 'authenticated', $q$select string_agg(name, ',') from storage.objects where bucket_id = 'session-clips'$q$), clip_b);
  perform t.eq('clips: a parent without a cadet reads none', t.scalar(pc, 'authenticated', $q$select count(*) from storage.objects where bucket_id = 'session-clips'$q$), '0');
  perform t.eq('clips: instructor A reads hub A''s clip only', t.scalar(ia, 'authenticated', $q$select string_agg(name, ',') from storage.objects where bucket_id = 'session-clips'$q$), clip_a);
  perform t.eq('clips: school admin A reads hub A''s clip only', t.scalar(sa, 'authenticated', $q$select string_agg(name, ',') from storage.objects where bucket_id = 'session-clips'$q$), clip_a);
  perform t.eq('clips: a groom reads none', t.scalar(gb, 'authenticated', $q$select count(*) from storage.objects where bucket_id = 'session-clips'$q$), '0');
  perform t.eq('clips: anon reads none', t.scalar(null, 'anon', $q$select count(*) from storage.objects where bucket_id = 'session-clips'$q$), '0');
  perform t.eq('clips: anon cannot upload', t.dml(null, 'anon', format(obj, 'cadets/' || cad_a || '/sessions/' || gen_random_uuid() || '.mp4')), 'ERR:42501');
  perform t.eq('clips: SUPER_ADMIN reads both', t.scalar(admin, 'authenticated', $q$select count(*) from storage.objects where bucket_id = 'session-clips'$q$), '2');
  perform t.eq('clips: instructor A can replace their hub''s clip (update)', t.dml(ia, 'authenticated', format($q$update storage.objects set name = name where bucket_id = 'session-clips' and name = %L$q$, clip_a)), 'OK:1');
  perform t.eq('clips: instructor A cannot move a clip to a hub-B cadet', t.dml(ia, 'authenticated', format($q$update storage.objects set name = %L where bucket_id = 'session-clips' and name = %L$q$, 'cadets/' || cad_b || '/sessions/' || gen_random_uuid() || '.mp4', clip_a)), 'ERR:42501');
  perform t.eq('clips: instructor B cannot touch hub A''s clip', t.dml(ib, 'authenticated', format($q$update storage.objects set name = name where bucket_id = 'session-clips' and name = %L$q$, clip_a)), 'OK:0');
  perform t.eq('clips: an instructor cannot delete', t.dml(ia, 'authenticated', $q$delete from storage.objects where bucket_id = 'session-clips'$q$), 'OK:0');
  perform t.eq('clips: a parent cannot delete', t.dml(pa, 'authenticated', $q$delete from storage.objects where bucket_id = 'session-clips'$q$), 'OK:0');
  perform t.eq('clips: the policies do not touch other buckets',
    (select count(*)::text from pg_policies where schemaname = 'storage' and policyname like 'session-clips%' and coalesce(qual, with_check) not like '%session-clips%'), '0');
  perform t.eq('clips: the five policies are in place (re-run made no duplicates)',
    (select count(*)::text from pg_policies where schemaname = 'storage' and policyname like 'session-clips%'), '5');

  -- ---------------------------------------------------------------- stall cameras
  perform t.eq('cameras: anon has no access at all', t.scalar(null, 'anon', 'select count(*) from public.stall_cameras'), 'ERR:42501');
  perform t.eq('cameras: parent A sees only the camera of their child''s horse', t.scalar(pa, 'authenticated', 'select string_agg(stream_path, '','') from public.stall_cameras'), 'pp-hub-alpha/stall-01');
  perform t.eq('cameras: parent B sees only theirs', t.scalar(pb, 'authenticated', 'select string_agg(stream_path, '','') from public.stall_cameras'), 'pp-hub-bravo/stall-01');
  perform t.eq('cameras: a parent without a cadet sees none', t.scalar(pc, 'authenticated', 'select count(*) from public.stall_cameras'), '0');
  update public.cadets set assigned_horse_id = horse_a where id = cad_b;  -- a hub-B cadet pointed at a hub-A horse
  perform t.eq('cameras: a horse of another hub than the child''s shows no camera', t.scalar(pb, 'authenticated', 'select count(*) from public.stall_cameras'), '0');
  update public.cadets set assigned_horse_id = horse_b where id = cad_b;
  update public.stall_cameras set is_active = false where horse_id = horse_b;
  perform t.eq('cameras: an inactive camera is hidden from the family', t.scalar(pb, 'authenticated', 'select count(*) from public.stall_cameras'), '0');
  update public.stall_cameras set is_active = true where horse_id = horse_b;
  perform t.eq('cameras: instructor A sees hub A''s camera only', t.scalar(ia, 'authenticated', 'select string_agg(stream_path, '','') from public.stall_cameras'), 'pp-hub-alpha/stall-01');
  perform t.eq('cameras: school admin A sees hub A''s camera only', t.scalar(sa, 'authenticated', 'select string_agg(stream_path, '','') from public.stall_cameras'), 'pp-hub-alpha/stall-01');
  perform t.eq('cameras: groom B sees hub B''s camera only', t.scalar(gb, 'authenticated', 'select string_agg(stream_path, '','') from public.stall_cameras'), 'pp-hub-bravo/stall-01');
  perform t.eq('cameras: SUPER_ADMIN sees both', t.scalar(admin, 'authenticated', 'select count(*) from public.stall_cameras where id::text like ''00000000-0000-0000-0000-000000009c0%'''), '2');
  perform t.eq('cameras: a parent cannot add one', t.dml(pa, 'authenticated', format($q$insert into public.stall_cameras (horse_id, hub_id, stream_path) values (%L, %L, 'x/y')$q$, horse_a, hub_a)), 'ERR:42501');
  perform t.eq('cameras: an instructor cannot change one', t.dml(ia, 'authenticated', $q$update public.stall_cameras set stream_path = 'x/y'$q$), 'OK:0');
  perform t.eq('cameras: one camera per horse', t.dml(null, 'postgres', format($q$insert into public.stall_cameras (horse_id, hub_id, stream_path) values (%L, %L, 'pp-hub-alpha/stall-02')$q$, horse_a, hub_a)), 'ERR:23505');
  perform t.eq('cameras: a stream path with a scheme or upper case is refused', t.dml(null, 'postgres', format($q$update public.stall_cameras set stream_path = 'rtsp://Cam/1' where horse_id = %L$q$, horse_a)), 'ERR:23514');
  perform t.eq('cameras: this migration never reads the stall_cctv_rtsp_url column',
    (select count(*)::text from pg_proc p join pg_namespace n on n.oid = p.pronamespace
      where n.nspname in ('public', 'app_private') and proname in ('passport_token_status', 'claim_passport', 'generate_passport_tokens')
        and prosrc like '%stall_cctv%'), '0');

  select id into other_cadet from public.cadets where passport_code = 'BSAH-TEST-0001';
  perform t.eq('fixture: the baseline cadet is untouched', (select first_name || '/' || current_rank from public.cadets where id = other_cadet), 'Asha/CADET_RIDER');
end $$;
select case when ok then 'PASS' else 'FAIL' end || '  ' || name || case when ok then '' else '   [' || detail || ']' end
from t.results where n > :start_n order by n;
