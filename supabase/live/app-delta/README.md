# App step 1 on the live project (applied 16 Dec 2026)

On 16 Dec 2026 the owner ran the app's 27-step database window (the small-pilot list) on the live project, from
17:11 to 17:33 IST. Step 1 is the app's field authorization delta, `20261104001700_mobile_field_authorization.sql`.
According to the app's rehearsal (below; not re-checked here), it is the only one of the 27 steps that changes an
answer this repository's tests expect.

This folder holds a byte-for-byte copy of that step, so `tests/run_as_applied.sh` can test what it enforces. The replica
gets step 1 only, so it is not a copy of live. **Do not apply anything from this folder.** It is already on live.

The file's own header still says "MERGED DRAFT" and "NOT APPLIED ANYWHERE REAL". That text predates the 16 Dec
application. It is kept unchanged so the file still matches the pinned hash.

| | |
| --- | --- |
| Source | app workspace repository, `foundations/live-delta/migrations/20261104001700_mobile_field_authorization.sql`, commit `55eb0dc` (unchanged since `ec63a38`, 4 Nov 2026) |
| SHA-256 | `3b626f8f5b043c6b6d5485eb7708734e1c07c71d37f825c47b78c50ab0785dbd`, the same as the window's pin file (`server/live-delta/owner-window/pins.sha256`) |
| Applied to live | 16 Dec 2026 at 17:11 IST (11:41:52 UTC), by the owner, as step 1 of the small-pilot window (id `MERGED`); its check matched |

## What it changes for this repository's tests

`tests/90_authenticated_read_tests.sql`, phase `app-delta`:

- **Stall camera link.** A signed-in parent can no longer read `equine_fleet.stall_cctv_rtsp_url`; it gives `42501`.
  In the file header's words (S7a/b): "camera links never reach clients".
- **Session skills.** An instructor can no longer insert into `session_skills` directly; it gives `42501`. Writes go
  through the `field_*` functions, which check role and hub (W1).

No TypeScript or JavaScript under `app/`, `lib/` or `components/` reads that column or writes that table (search, 16 Dec).
Only `scripts/security-live-probe.mjs` mentions them, and it checks that a visitor cannot read them, which still holds.

After step 1, `run_as_applied.sh` also re-runs 95, 96 and 76. Those are regression guards for the website's own
hardening, not tests of step 1.

## What is not here

- **The other 26 steps.** They add app-owned objects (the `field` schema, billing, notifications, dashboards and
  hardening). The app workspace repository tests them.
  - Its 15 Dec rehearsal (`MOBILE_APP_PLANNING/evidence/2026-12-15-db-rehearsal/`) ran this repository's final-state
    suites after every step: `chain-pilot` covers the 27-step list and `chain-full` all 33.
  - In both, only these two answers changed, and both changed at step 1.
- **One step that touches the website's tables.** Steps 24 and 33 (G26) took TRUNCATE, REFERENCES and TRIGGER away from
  `anon` and `authenticated` on every public table, the website's included. No test here asserts those privileges, and
  the rehearsal saw no website test change. The replica does not model it.
- **The rollback.** It is not copied on purpose. Steps 2 to 27 sit on top of step 1 on live, and the app's own rollback
  order (G5 first, then this one) applies. Never roll step 1 back on its own.
