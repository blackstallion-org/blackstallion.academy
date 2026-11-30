# Sovereign Passport system: tokens, QR printing, activation, arena attendance

Source: the founder's Master Engineering Directive (30 Nov 2026), Parts 01–03. For stall CCTV, see `docs/CCTV_MEDIAMTX.md`.

## Tokens
- **Cadet tokens:** `BSAH-<CITY>-<YY>-XXXXXX`, e.g. `BSAH-HYD-26-8K4M9P`. Six random characters.
- **School demonstration specimens:** `BSAH-DEMO-<YY>-XXXX`, e.g. `BSAH-DEMO-26-7M2K`. Four random characters. These can never be
  activated.
- **Character set:** `ABCDEFGHJKMNPQRSTUVWXYZ23456789`, 31 characters, with no 0, O, 1, I or L. The directive's written set
  accidentally lists an L while saying L is excluded, so L is left out. It is the same set in:
  - `lib/passport/token.ts`;
  - `scripts/lib/passport-tokens.mjs`;
  - the database check constraint.
- **Scale:** six characters from 31 gives about 887 million codes per city and year. A new city or year only changes the
  prefix (`BSAH-BLR-27-…`). Batches of 100, 500 or 5,000 come from the same table and script.

## Making a batch (owner)
```bash
node scripts/passport-batch.mjs --city HYD --year 26 --count 100 --demo 10 --batch BATCH-001-HYD
```

It writes `output/passports/BATCH-001-HYD/` (not committed), containing:
- `insert.sql`: the 110 rows for `public.passport_tokens`. Run it once in the Supabase SQL editor. It inserts every code or none: if any code is already in use (as a card or a cadet's passport code) it stops, and you generate a new batch rather than print a duplicate.
- `batch-001-manifest.csv`: serial 001–100 (demos D01–D10), the token, the QR file names and the URL.
- `qr/<token>.svg` and `qr/<token>.png`: level H error correction, a white quiet zone, and 600 DPI PNG. Each encodes
  `https://blackstallion.academy/p/<token>`.
- `BATCH-001-HYD-print.pdf`: 100 pages, one per passport, with the vector QR, the token and the serial, ready for the digital
  press. Demos are in a separate PDF.
- `BATCH-001-HYD.zip`: everything above, for the print vendor.

The script never talks to a database. Tokens enter the registry only when `insert.sql` is run. The database can also generate tokens
itself: `select app_private.generate_passport_tokens('HYD', 26, 100, 'BATCH-001-HYD');`, for a super admin.

## What `/p/<token>` shows

| Who opens it | They see |
| --- | --- |
| Anyone, with an **unclaimed** cadet token | **Activate Sovereign Passport.** The guardian signs in (phone OTP or email), then gives the cadet's full name, date of birth (ages 6–17), school hub and their own name. `claim_passport` (PARENT accounts only) creates the cadet in one transaction, sets `cadets.passport_code` to the token and flips it to CLAIMED. It is single use. |
| A signed-in **instructor of the cadet's hub** | **Instructor Arena Action Sheet.** The cadet's name, rank and assigned stallion; one-tap **Log attendance**; **Record 10 s clip**, which stops at 10.0 s, records 720p MP4 at about 2–4 MB, and uploads to the private `session-clips` bucket. Offline, the clip waits on the iPad with a `PENDING_UPLOAD` badge and syncs when the connection returns. |
| Anyone else, once **claimed** | **Verification Seal**, read-only: first name and last initial, rank, riding hours, hub, and STPCI/EFI status. Phone, address, date of birth, medical and payment details are never read. |
| A **demo** token | A "specimen for schools" notice. |
| A revoked or unknown token | A "withdrawn" or "not recognised" notice. |

- **The iPad scan (tap 1):** the iPad's own camera reads the QR and opens `/p/<token>`, so no scanner app is needed. Codes typed
  at `/verify` are forwarded to `/p/<token>`.
- **Before the migration is applied,** `/p/<token>` says the registry is not connected yet.

## Database
- **Migration:** `supabase/live/migrations/20261130002000_passport_tokens.sql`, with rollback in `supabase/live/rollback/`.
- **Tests:** `supabase/live/tests/90_passport_tests.sql` and `91_passport_rollback_tests.sql`, run by the `database` CI job.
- **Contents:**
  - tables `passport_tokens`, `session_attendance` and `stall_cameras`;
  - the private bucket `session-clips`;
  - `public.passport_token_status`, `public.claim_passport` and `app_private.generate_passport_tokens`;
  - the column `school_hubs.city_code`.
- **Row Level Security:**
  - parents see their own cadets;
  - instructors see and write only within their hub;
  - super admins see everything;
  - anonymous users see nothing private.
- **Not applied.** When the owner applies it:
  - **Order:** apply 001200 (anon hardening) and 001800 (signed-in hardening) first. Both check the exact column list of
    `school_hubs`, and this migration adds `city_code`. 001800 must come first in any case, so `equine_fleet.stall_cctv_rtsp_url`
    stops being readable by every signed-in user.
  - **It refuses to run without** 001000 (rate limits, audit) and 001400 (registration: `is_super_admin`, `guardian_children`).
  - **Roll it back before** rolling back 001400.
- **CI:** 639 checks pass on a local PostgreSQL 16 replica (`supabase/live/tests/run.sh`), including this migration applied twice,
  its rollback applied twice, and the re-apply.
- **What the database decides:**
  - `passport_token_status` returns the hub's **slug**; the website shows its public codename, never a school name.
  - `claim_passport` requires a PARENT account, and a card printed for one city (`BSAH-HYD-…`) is activated only at a hub whose
    `city_code` matches (when set).
  - A claimed cadet takes the hub's horse if the card was printed with one.
  - Deleting a cadet removes its card and its attendance rows.
