-- Ten Pan-India circuits (founder's Chapter 13 directive, 29 Nov 2026). Data only; safe to re-run.
--
-- WHICH DATABASE: this is the website-only design tree (supabase/migrations/). It is NOT for the live project
-- tgwadczrfbljnepoaqtb, which runs the operations schema (school_hubs.school_name / slug, no regional_zones table); see
-- supabase/live/README.md: "The website-only tree in ../migrations/ must not be applied there". Never apply this file to live.
--
-- The website's `network` (lib/content/schools.ts) moved from six circuits to ten, and zone codes 03-06 now name different regions.
-- This brings the design tree's reference data in line with it:
--   * regional_zones 01-10 are upserted by code, so existing rows keep their ids;
--   * hub 01B takes its new name (Begumpet, Jubilee Hills & Gachibowli); hub 01C, which was Gachibowli, becomes the
--     Vijayawada-Amaravati corridor in Andhra Pradesh. Both stay 'prospect': target corridors, not signed partners or campuses.
-- GUARD (30 Nov 2026 review): relabelling a row in place silently moves everything that points at it (a cadet whose home zone was
-- the old 03 "Maharashtra" would read "Rajasthan"). So before any relabel, every foreign key that references regional_zones or
-- school_hubs is checked, from the catalog; if any row points at a zone or hub that is about to change meaning, the migration stops
-- with an error naming the table, and nothing is changed. Rows already relabelled (a re-run) are not counted.

do $guard$
declare
  fk record; n bigint; ids uuid[];
begin
  -- zones whose name is about to change (codes 03-06 change region; 01-02 only gain cities in the description)
  select coalesce(array_agg(z.id), '{}') into ids
    from public.regional_zones z
    join (values ('03', 'Rajasthan Royal Heritage & Boarding Circuit'), ('04', 'Maharashtra & Western India Circuit'),
                 ('05', 'Karnataka Metropolitan Circuit'), ('06', 'Tamil Nadu Coastal & Institutional Circuit')) t(code, name)
      on t.code = z.code and z.name <> t.name;
  for fk in
    select c.conrelid::regclass as tbl, a.attname as col
      from pg_constraint c join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
     where c.contype = 'f' and c.confrelid = 'public.regional_zones'::regclass
  loop
    execute format('select count(*) from %s where %I = any($1)', fk.tbl, fk.col) into n using ids;
    if n > 0 then
      raise exception 'ten_circuits: % row(s) of %.% point at a zone (03-06) whose region is about to change; reassign them first', n, fk.tbl, fk.col;
    end if;
  end loop;

  -- hub 01C, unless it is already the Vijayawada corridor
  select coalesce(array_agg(h.id), '{}') into ids
    from public.school_hubs h where h.code = '01C' and h.display_name <> 'Vijayawada–Amaravati Educational Corridor';
  for fk in
    select c.conrelid::regclass as tbl, a.attname as col
      from pg_constraint c join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
     where c.contype = 'f' and c.confrelid = 'public.school_hubs'::regclass
  loop
    execute format('select count(*) from %s where %I = any($1)', fk.tbl, fk.col) into n using ids;
    if n > 0 then
      raise exception 'ten_circuits: % row(s) of %.% point at hub 01C (Gachibowli), which becomes the Vijayawada corridor; reassign them first', n, fk.tbl, fk.col;
    end if;
  end loop;
end
$guard$;

insert into public.regional_zones (code, name, description) values
  ('01', 'Telangana & Andhra Pradesh Circuit', 'Hyderabad & Vijayawada'),
  ('02', 'National Capital Region Circuit', 'New Delhi, Gurugram & Noida'),
  ('03', 'Rajasthan Royal Heritage & Boarding Circuit', 'Jaipur, Jodhpur & Ajmer'),
  ('04', 'Maharashtra & Western India Circuit', 'Mumbai & Pune'),
  ('05', 'Karnataka Metropolitan Circuit', 'Bengaluru'),
  ('06', 'Tamil Nadu Coastal & Institutional Circuit', 'Chennai'),
  ('07', 'Kerala Heritage & Campus Circuit', 'Kochi & Thiruvananthapuram'),
  ('08', 'Northern Foothills & Boarding Circuit', 'Dehradun, Mussoorie & Shimla'),
  ('09', 'Central India Educational Circuit', 'Indore & Bhopal'),
  ('10', 'Eastern India Institutional Circuit', 'Kolkata')
on conflict (code) do update set name = excluded.name, description = excluded.description, active = true;

update public.school_hubs
   set display_name = 'Begumpet, Jubilee Hills & Gachibowli Academic Axis', location_label = 'Hyderabad'
 where code = '01B';

update public.school_hubs
   set display_name = 'Vijayawada–Amaravati Educational Corridor', location_label = 'Vijayawada, Andhra Pradesh'
 where code = '01C';
