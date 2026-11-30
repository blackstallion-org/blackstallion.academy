# Checklist · Passport tokens, variable-data QR printing, instructor workflow, zero-GPU CCTV (founder's directive, 30 Nov 2026)

**Owner decision:** build the full web side, and write and test the database migration without applying it to the live database.
Flutter gets a contract only.

`[x]` done · `[~]` done as adjusted · `[ ]` owner item.

## Part 01 · Tokens
- [x] **Formats:** `BSAH-HYD-26-XXXXXX` (6 random characters) and `BSAH-DEMO-26-XXXX` (4).
- [~] **Character set:** 31 characters, with no 0, O, 1, I or L. The written set includes an L by mistake, so it is excluded.
- [x] **`passport_tokens` table,** as specified: `kind` CADET/DEMO, and `assigned_horse_id` pointing to the live `equine_fleet`.
- [x] **Row Level Security:** super admin everything; instructors and school admins their own hub; parents their own cadet;
  anon nothing.
- [x] **Generators:**
  - `app_private.generate_passport_tokens` in the database;
  - `scripts/passport-batch.mjs` for 100 cadet + 10 demo codes; a new city or year changes only the prefix.
- [x] **Claim flow (`claim_passport`):**
  - signed-in parent only; one transaction, single use;
  - DEMO and REVOKED tokens are refused;
  - it sets `cadets.passport_code` to the token, so the existing `verify_passport` works;
  - the date of birth is stored only in `guardian_children`.
- [x] **The activation form at `/p/<token>`:** cadet name, date of birth, hub, and guardian name. Phone and email come from the
  signed-in account (phone OTP sign-in already exists).

## Part 02 · QR codes and print package
- [x] **One URL per passport:** `https://blackstallion.academy/p/<TOKEN>`, at QR level H. A 50-byte URL needs version 6
  (41×41 modules).
- [x] **`/p/[token]` decides the view by role:**
  - unclaimed: activation;
  - an instructor of the cadet's hub: the action sheet;
  - everyone else: the seal (name and last initial, rank, riding hours, hub codename, STPCI/EFI status).
  - Private fields are never read.
- [x] **The print package** (`output/passports/<batch>/`):
  - `insert.sql` and the manifest CSV;
  - SVG and 600 DPI PNG QR codes (591 px at 25 mm, pure black and white);
  - a 100-page PDF at 100 × 140 mm with the QR as vectors;
  - a separate demo PDF;
  - one ZIP of all of it.
  - Every QR is read back by an independent decoder before the batch is written.
  - **Dry run:** 110 codes and a 1.9 MB ZIP.

## Part 03 · Instructor iPad workflow
- [x] **Tap 1:** the iPad's own camera opens `/p/<token>`, so no scanner app is needed; the token can also be typed at /verify.
- [x] **Tap 2:** one tap writes a `session_attendance` row (time, hub, instructor) under Row Level Security for the instructor's own
  hub.
- [x] **Tap 3:** "Record 10 s clip" records 1280×720 MP4 at about 2.5 Mbps and stops itself at 10.0 s. It uploads through a signed
  URL to the private `session-clips` bucket at `cadets/{cadet_id}/sessions/{attendance_id}.mp4` (8 MB cap).
- [x] **Offline queue:** clips wait in IndexedDB with a `PENDING_UPLOAD` badge and sync on `online` and on focus. A clip is deleted
  only after the server confirms it arrived.

## Part 04 · CCTV
- [x] `stall_cameras` table, with Row Level Security: a parent resolves only their cadet's assigned horse, in that cadet's hub.
- [x] `/api/stream-token` issues a 15-minute RS256 JWT for one path; `/api/stream-jwks` publishes the key. Node crypto only, no new
  dependency.
- [x] `docs/CCTV_MEDIAMTX.md` covers the MediaMTX remux configuration (no transcoding), the WireGuard link to the stable LAN, and
  the camera settings.
- [~] **No real school names** (the 11 Oct rule): hub codenames and slugs only. The seal returns the hub slug, not the school name.
- [ ] **Owner:**
  - apply migrations 001200, then 001800, then 002000;
  - set `STREAM_JWT_PRIVATE_KEY` and `STREAM_BASE_URL`;
  - rent the VPS, install MediaMTX, and add a `stall_cameras` row per stall.

## Flutter
- [x] The contract is in `docs/MOBILE_BACKEND_CONTRACTS.md` §11: the status and claim RPCs, attendance, the clip path and the
  stream-token API.

## Verification
- [x] **Database:** `supabase/live/tests/run.sh`, 639 passed, 0 failed (PostgreSQL 16), including apply ×2, rollback ×2 and
  re-apply.
- [x] **Unit tests:**
  - `tests/qr-levels.test.mjs` and `tests/passport-batch.test.mjs`;
  - `tests/passport-route.test.mjs` and `tests/stream-token.test.mjs`.
- [x] **e2e:**
  - `/p/<token>` says the registry is not connected (no keys here);
  - a malformed code is "Not recognised";
  - `/verify/<token>` forwards to `/p/<token>`.
