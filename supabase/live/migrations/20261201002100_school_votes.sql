-- Student vote, 1 Dec 2026 (owner: a Meta campaign asks students "Should BSAH come to your school?"; the academy uses the
-- tallies when approaching schools). ANONYMOUS by design: no name, e-mail, phone, IP or user agent, so no personal data
-- from minors is collected. A vote is yes/no, a school name, a city and an optional class (6 to 12), plus campaign
-- attribution (UTM tags, route, referrer host; the same allow-list as public.submit_lead_v2).
-- Live project copy: staff = app_private.is_website_staff() (SUPER_ADMIN). Visitors may only add a vote through
-- public.submit_school_vote; staff read the votes and the
-- tally. Votes are never shown on the public site, so no school is named there.
-- NOT APPLIED to any live project. Apply with owner approval (Supabase SQL editor or CLI).

create table if not exists public.school_votes (
  id uuid primary key default gen_random_uuid(),
  vote boolean not null,
  school_name text not null check (length(btrim(school_name)) between 2 and 120),
  city text not null check (length(btrim(city)) between 2 and 60),
  class_level text check (class_level is null or class_level in ('6', '7', '8', '9', '10', '11', '12')),
  attribution jsonb not null default '{}'::jsonb check (pg_column_size(attribution) <= 2048),
  idempotency_key text not null unique check (idempotency_key ~ '^[A-Za-z0-9_-]{16,64}$'),
  created_at timestamptz not null default now()
);
create index if not exists school_votes_school_city_idx on public.school_votes (lower(btrim(school_name)), lower(btrim(city)));
create index if not exists school_votes_created_idx on public.school_votes (created_at desc);

alter table public.school_votes enable row level security;
revoke all on public.school_votes from public, anon, authenticated;
grant select on public.school_votes to authenticated;
drop policy if exists school_votes_staff_read on public.school_votes;
create policy school_votes_staff_read on public.school_votes for select to authenticated using ((select app_private.is_website_staff()));

-- Returns {"status":"stored"} or {"status":"duplicate"}. Raises on invalid input (the server action validates first).
create or replace function public.submit_school_vote(
  p_vote boolean, p_school text, p_city text, p_class text, p_attribution jsonb, p_idempotency_key text
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare clean_attr jsonb;
begin
  if p_vote is null then raise exception 'vote required'; end if;
  if p_school is null or length(btrim(p_school)) not between 2 and 120 then raise exception 'invalid school'; end if;
  if p_city is null or length(btrim(p_city)) not between 2 and 60 then raise exception 'invalid city'; end if;
  if nullif(p_class, '') is not null and p_class not in ('6', '7', '8', '9', '10', '11', '12') then raise exception 'invalid class'; end if;
  if p_idempotency_key is null or p_idempotency_key !~ '^[A-Za-z0-9_-]{16,64}$' then raise exception 'invalid idempotency key'; end if;
  select coalesce(jsonb_object_agg(key, left(value #>> '{}', 200)), '{}'::jsonb) into clean_attr
    from jsonb_each(coalesce(p_attribution, '{}'::jsonb))
    where key in ('path', 'hub', 'campaign', 'qr', 'referrer', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content')
      and jsonb_typeof(value) = 'string';
  insert into public.school_votes (vote, school_name, city, class_level, attribution, idempotency_key)
    values (p_vote, btrim(p_school), btrim(p_city), nullif(p_class, ''), clean_attr, p_idempotency_key)
    on conflict (idempotency_key) do nothing;
  if not found then return jsonb_build_object('status', 'duplicate'); end if;
  return jsonb_build_object('status', 'stored');
end $$;
revoke all on function public.submit_school_vote(boolean, text, text, text, jsonb, text) from public;
grant execute on function public.submit_school_vote(boolean, text, text, text, jsonb, text) to anon, authenticated;

-- The staff tally: one row per school and city (names folded to one spelling by case and spaces).
create or replace view public.school_vote_tally with (security_invoker = true) as
  select
    initcap(lower(btrim(school_name))) as school,
    initcap(lower(btrim(city))) as city,
    count(*) filter (where vote) as yes,
    count(*) filter (where not vote) as no,
    count(*) as total,
    max(created_at) as last_vote
  from public.school_votes
  group by 1, 2;
revoke all on public.school_vote_tally from public, anon;
grant select on public.school_vote_tally to authenticated;
