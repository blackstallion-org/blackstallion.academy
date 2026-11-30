-- Ten Pan-India circuits (founder's Chapter 13 directive, 29 Nov 2026). Data only; safe to re-run.
-- The website's `network` (lib/content/schools.ts) moved from six circuits to ten, and zone codes 03-06 now name different regions.
-- This brings the reference data in line with it:
--   * regional_zones 01-10 are upserted by code, so existing rows keep their ids (and every foreign key that points at them);
--   * hub 01B takes its new name (Begumpet, Jubilee Hills & Gachibowli); hub 01C, which was Gachibowli, becomes the
--     Vijayawada-Amaravati corridor in Andhra Pradesh. Both stay 'prospect': target corridors, not signed partners or campuses.
-- No school is named. Applying this to the live project is a separate, deliberate step (Supabase CLI or connector).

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
