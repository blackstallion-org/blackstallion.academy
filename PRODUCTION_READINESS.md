# BSAH website — production readiness (24 October 2026, final completion pass)

Re-audit after the "Final Production Completion" directive. Every status is backed by evidence observed this session;
nothing is claimed live that was not observed. No credential appears in this file, in git or in any log.

Status words: **Complete** (works in the intended environment, evidence below) · **Partial** · **Blocked** (needs an
external account or approval) · **Deferred** (excluded from launch scope by instruction) · **Not started**.

## 0a. Search engines, 9 December 2026 (newest)

- **Why Google could not index the site:** production `robots.txt` said `Disallow: /`, because `NEXT_PUBLIC_ALLOW_INDEXING`
  was never set. Separately, every canonical and sitemap URL named `blackstallion.academy`, which 308-redirects to `www.`.
- **The fix, by owner decision:**
  - www is the canonical address (`lib/seo/site.ts`).
  - Indexing is on automatically when `VERCEL_ENV=production`.
  - Previews, local builds and every `*.vercel.app` host stay noindex.
  - `NEXT_PUBLIC_ALLOW_INDEXING=0` is the kill switch.
- **Also done:**
  - Private routes are disallowed and noindexed.
  - Login redirects and the APIs send `X-Robots-Tag`.
  - Search-led titles and descriptions on every public page.
  - Structured data: WebSite, EducationalOrganization, BreadcrumbList and Article.
  - The `/site-index` page is linked from the footer.
  - A web manifest and icons.
  - Crawlers skip the intro film.
  - `tests/seo.test.mjs` and `scripts/seo-check.mjs` (part of e2e).
- **Status:** Complete in code and **verified on the live site on 10 Dec** (PR #55 merged as `a78d04d`; details in `docs/SEO.md` § "Verified on the live site"). Whether Google indexes the site is up to Google, and the owner confirms it in Search Console.
- **Risk the owner accepted:** S9 key rotation and staff authenticator enrolment were still open when indexing was enabled.
- Owner steps: `docs/SEO.md` and `docs/LAUNCH_DAY.md` step 11.

## Current state, 9 December 2026 (read this first)

Sections 1 to 3, 5 and 6 below are a **24 October 2026 snapshot kept as history**; some of their statements are now false and are corrected
here. Only this section, §0 (5 Dec) and §4b/§4c (30 Nov, 8 Dec) are current. Each fact names the file that records it; "not verified" marks
what this pass could not check (no contact with any hosted project was made).

- **Live database (5 Dec 2026, recorded in `docs/security/SECURITY-AUDIT.md` §6 and §0 above):** `001200`, `001600`, `001800`, `001900`
  and `002200` are on the live project, applied with the owner's approval; the 24 Oct line "hardening 001200 ... not applied" (§2, Database) is
  history. `002300` (`supabase/live/migrations/20261205002300_rpc_execute_revoke.sql`) is prepared and **not applied**: it waits for the
  production deployment and `SUPABASE_SECRET_KEY`. Not verified today: the present live state (re-run `scripts/security-live-probe.mjs`, read-only).
- **Not on the live database (per §0 above):** `001300` (media library, `20261029001300_bsah_media_library.sql`), `001700` (motion lab),
  `002000` (passport tokens) and `002100` (school votes). The 5 Dec rehearsal note in `docs/security/evidence/2026-12-05/baseline/sql-live.txt`
  shows 001300 being rehearsed on the replica only. Until applied, `/gallery` does not load its feed, and `/p/<token>` and `/vote` use their fallbacks.
- **Legal pages:** `/terms`, `/refunds` and `/safeguarding` are working drafts hidden behind `lib/content/legal-status.ts`
  (`LEGAL_DRAFTS_PUBLISHED = false`): each route answers "not found" and the footer and sitemap omit them until counsel signs off and every
  `[OWNER TO FILL: ...]` marker in `lib/content/legal.ts` is replaced. This supersedes the §4c line that says the pages are linked from the footer
  with a visible draft banner. `tests/legal-pages.test.mjs` refuses `true` while a marker remains.
- **Command Center:** `/admin/command` is in this branch (`app/admin/command/`, `lib/admin/command-center*.ts`). The app-side operations panels
  need the database function `command_center_ops` (called G38 in the code, `lib/admin/command-center-server.ts`), which is **not applied**; until
  it is, those panels read "not connected yet" and the website-side panels still show. Not verified: that the G38 function text exists in this repository (it was not found under `supabase/`).
- **Payments:** online payment switches on when all three of `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` are set
  (`lib/registration/razorpay.ts`, `lib/payments/core.ts`, start-up check in `lib/env.ts`); with fewer, the site says online payment is not switched on.
  Not verified: that a merchant account exists or the keys are set in Vercel.
- **Tests:** the counts in §0 (555) and §4c (570) are older; use the latest line in `PROGRESS.md`.

## 0. Security update, 5 December 2026 (newer than the sections below)

Full security audit on branch `security/audit-2026-12-05` (details, tests and remaining risks: `docs/security/SECURITY-AUDIT.md` §0).

- **Live database, applied with the owner's approval:** `001600` (document storage follows the application status), `001800`
  (signed-in accounts no longer read horse microchips and camera links, hub terms or other families' records: S7 closed), `001900`
  (one pending payment order per application) and `002200` (the database itself requires the staff second factor once a staff account
  has one; visitors can no longer set workflow columns on the intake tables; media bucket limits). The never-used seed accounts are banned (S8).
- **Prepared, not applied:** `002300` (lead-intake and rate-limit functions for the server only). Apply after this branch is in production
  **and** `SUPABASE_SECRET_KEY` is set there.
- **Still not on the live database (other sessions' feature work):** `001300` and `001700` (media library, gallery feed), `002000` and
  `002100` (passport tokens, school votes); until they are applied the `/gallery` feed does not load, and `/p/<token>` and `/vote` run on their fallbacks.
- **Code:** outbound API and webhook addresses restricted, sign-in rate limits fail closed, applications search sanitised, database
  messages allow-listed, `server-only` on every secret-reading module, start-up environment check, unused 3D packages removed.
- **Tests:** `npm test` 555 / 555, SQL 235 + 640 + 683, lint, types, build, bundle scan, `npm audit` 0.
- **Verdict for the security gate: conditional GO.** It waits on two owner actions: confirming the 23 Oct key rotation (S9), and every
  staff account enrolling an authenticator at `/admin/mfa` (the database check applies per account once it has one). Then come the merge,
  `SUPABASE_SECRET_KEY` and `002300`. Also for the owner: leaked-password protection, branch protection, Turnstile, backups.

## 1. Verdict (24 Oct 2026, history)

- **Verified website readiness: 82.5 % (weighted, §3; 100 % is not claimed).** The score is flat against the previous
  audit (83 %) on purpose: deployment readiness went up (the branch is pushed, CI is green, previews run against the
  real database), while four new findings (S15 to S18, one of them the third-party media dependency) are now counted
  and nobody has looked at the Formspree inbox.
- **Production verdict: live on the vercel.app address by the owner's decision (24 Oct 2026, 19:25 UTC); not yet a
  launch.** The owner approved a public `https://project-t9r95.vercel.app` with the gates still open (merge commit
  `b76131b`; S17 accepted). It serves all 34 public routes, the database is up and indexing is off. A commercial launch
  waits for the gates G1 to G16 in `docs/LAUNCH_INSTRUCTIONS.md`, and those depend on the owner: (1) a staff account has
  to exist and be exercised, (2) the shared-schema hardening, the seed accounts, the pasted keys and the plan choices
  need decisions, (3) the legal and business items in `docs/BUSINESS_LEGAL_REVIEW.md` (D1 to D12) need sign-off,
  (4) DNS, the Resend domain and indexing remain separate approvals (steps 2, 3 and 5 of the launch plan).
- **Mobile apps' backend: the foundation is ready for app development, not for a public app launch**
  (`docs/MOBILE_BACKEND_CONTRACTS.md` §0): sign-in, roles, profiles, cadets, credential check, lead capture and
  private storage are implemented and tested; any signed-in user can still read camera links, microchips, revenue
  shares and all achievements (S7); no backups on the current plan; app deep links are not in the Auth allow-list yet.

## 2. Where everything is (24 Oct 2026, history)

| Item | Value |
| --- | --- |
| Code | GitHub `blackstallion-org/blackstallion.academy` (public). Branch `session/2026-10-24-final-completion` is **pushed** (code head `561c8c8`, 84 commits). **Pull request #1 was merged into `main` on 24 Oct 2026 at 19:25 UTC** (merge commit `b76131b`, 889 files; document-only commits follow in a later pull request). `main` **has no branch protection** (the push token cannot set it; owner, `docs/DEPLOYMENT_RUNBOOK.md` §6). Rollback tag `checkpoint/pre-final-2026-10-23`. Earlier branch `session/2026-10-23-production-integration` also pushed |
| CI | `.github/workflows/ci.yml` (`verify`, `database`, `e2e`) green on the code head for the push run and the pull-request run, on four earlier heads and on the merge commit `b76131b` on `main`; `.github/workflows/uptime.yml` waits for the repository variable `UPTIME_URL` (a production deployment now exists at `https://project-t9r95.vercel.app`; the variable is not set yet) |
| Hosting | Vercel team `blackstallion` (**Hobby plan**: non-commercial use only, a commercial launch needs Pro), project `blackstallion-academy`, Git-connected, production branch `main`, eight environment variables for Production and Preview, functions pinned to Seoul (`icn1`). Deployment Protection is "Standard" (previews private, production domains public). Previews of `395216b` and `561c8c8` built and were checked. **Production of `b76131b` is live and public at `https://project-t9r95.vercel.app`** (the project's default domain; `blackstallion-academy.vercel.app` is not assigned to it) |
| Database | Supabase `tgwadczrfbljnepoaqtb` (Free plan, Seoul; shared with the operations apps). Website layer and fixes F1/F2 live; hardening 001200 prepared, pre-flight clean, **not applied** (24 Oct; **since applied**, see "Current state, 9 December 2026") |
| Auth URLs | Redirect allow-list: `https://blackstallion-academy-*-blackstallion.vercel.app/**`, `https://blackstallion-academy.vercel.app/**`, `https://blackstallion.academy/**`. Site URL unchanged (`http://localhost:3000`, other apps). **The live address `https://project-t9r95.vercel.app/**` is not listed**, so a password-reset e-mail sent from it would fall back to the Site URL; add it (owner: Supabase → Authentication → URL Configuration) or give the project the `blackstallion-academy.vercel.app` name |
| Docs | `docs/WEBSITE_HANDOVER.md` (start here), `docs/LAUNCH_INSTRUCTIONS.md`, `docs/BUSINESS_LEGAL_REVIEW.md`, `DATABASE_ARCHITECTURE.md`, `SECURITY_AUDIT.md`, `PERFORMANCE_REPORT.md`, `TEST_RESULTS.md`, `DEPLOYMENT_RUNBOOK.md`, `ENVIRONMENT_VARIABLES.md`, `MOBILE_BACKEND_CONTRACTS.md`, `ADMIN_CONSOLE.md`, `PERF_NOTES.md`, `IMPLEMENTATION_PROGRESS.md` (all under `docs/`) |

## 3. Status by area (24 Oct 2026, history)

Weights sum to 106 (payments carry 0 because they are outside the launch scope). The scores are judgments backed by
the evidence column, not measurements; the weights are the earlier ones plus one new row (23).

| # | Area | Status | Score | Weight | Evidence / remaining |
| --- | --- | --- | ---: | ---: | --- |
| 1 | Frontend | Complete | 94 | 8 | 41 routes; route audit (410 runs) and final matrix (240 runs): no horizontal scrolling, one `h1` and one `main` everywhere, 0 unnamed controls; forbidden font fixed; `/tournaments` and `/parents` checked on the preview. Open: the damaged `royal` thumbnail on `/schools`, three minor items (m2, m10, part of m9) |
| 2 | UI/UX | Complete | 92 | 6 | design preserved; nav, menu, footer, reels fixed; finale motto over the horse silhouette on phones is a design decision |
| 3 | Animations | Complete | 95 | 5 | GSAP/Motion/Lenis/3D kept; reduced motion fixed site-wide; effects deferred until near the viewport |
| 4 | Mobile performance | Partial | 65 | 6 | lab: home 40 to 66, reels 70 to 77; server to database 635 to 45 ms; eight CDN stills 60.8 to 3.5 MB; 80+ not reached and nothing measured on a real device (`docs/PERFORMANCE_REPORT.md`) |
| 5 | Backend | Complete | 92 | 6 | server actions validated; 85 unit tests; health endpoint (`/api/health`) |
| 6 | Supabase | Partial | 80 | 7 | layer and F1/F2 live; 001200 pre-flight clean and API logs show no other consumers, but it needs approval; no backups on the Free plan; restore rehearsed locally only |
| 7 | Authentication | Partial | 70 | 6 | server-side role checks, redirect allow-list, generic errors; staff sign-in not yet exercised (owner); staff password only, no second factor (S16) |
| 8 | Admin dashboard | Partial | 70 | 6 | complete feature set, 30 tests, no-JS safe; never run by a signed-in `SUPER_ADMIN` |
| 9 | Enquiry pipeline | Complete | 92 | 6 | live MOU and QR parent enquiries reached Supabase, Formspree and Resend on a preview; other gates covered by tests |
| 10 | Resend | Partial | 70 | 3 | live staff notifications; sending domain unverified, so no branded sender or receipts (DNS approval) |
| 11 | Formspree | Partial | 90 | 2 | submissions accepted by Formspree's endpoint (logged `channels: ["database","formspree"]`); nobody has looked at the Formspree inbox (owner sign-in) |
| 12 | Storage | Partial | 80 | 3 | private PDF storage live; staff media upload untested live |
| 13 | MOU PDF | Complete | 100 | 3 | download and private copy live; content parity tested |
| 14 | Certificate verification | Complete | 85 | 4 | `/verify` and `/verify/[code]` use the live registry; no revocation fields in the schema |
| 15 | QR tracking | Complete | 100 | 3 | live attribution and `qr_lead_captures` mirror |
| 16 | Payments | Deferred | — | 0 | not in launch scope; helpers tested, nothing live, clearly labelled |
| 17 | Security | Partial | 70 | 8 | S1/S2 fixed live, zod CVE fixed; S3 to S9 and S15 to S18 open or waiting for approval (`docs/SECURITY_AUDIT.md`) |
| 18 | Accessibility | Complete | 90 | 4 | Lighthouse 96 to 100; WCAG 2.2 target size: 0 failures in 80 page-widths; ARIA, labels, focus, inert fixed; m10 contrast is a design decision |
| 19 | SEO | Complete | 90 | 3 | metadata, canonicals, sitemap, robots, OG, JSON-LD, 404s; indexing waits for launch approval |
| 20 | Monitoring | Partial | 65 | 3 | health endpoint, redacted server-error logs, uptime workflow, deployment e-mails; no alert address set, nothing configured on production |
| 21 | Testing | Complete | 92 | 5 | 85 unit, 176 + 179 + 12 SQL, 19 browser, 410 + 240 audit runs and the effects audit, CI green on the code head (`docs/TEST_RESULTS.md`) |
| 22 | Deployment readiness | Partial | 80 | 6 | pushed, draft PR #1 with green CI, previews build and reach the database; launch plan with gates written; branch protection not set (owner); production not deployed |
| 23 | Media delivery | Partial | 60 | 3 | the eight new stills now load through the provider's resizer (0.2 to 0.8 MB each), but those eight, the 21 journal images and eight videos still come from a third party's CDN: no integrity check, licence unconfirmed (D8), self-hosting needs the owner's machine (the other 60 stills are shipped files) |
| | **Weighted total** | | **82.5** | 106 | 8,748 / 106 |

## 4. What the final completion pass delivered (24 Oct)

- **GitHub**: the branch is on GitHub with all history; pull request #1 was merged on 24 Oct 2026 (19:25 UTC, merge
  commit `b76131b`); CI (`verify`, `database`, `e2e`) green on push, pull-request and `main` runs; a secret scan of every
  pushed range (no secret-shaped line). Push tokens are fine-grained, single-repository and short-lived; any token still
  listed under GitHub → Settings → Developer settings → Personal access tokens (names start `bsah-temp-`) is to be deleted.
- **Public launch (24 Oct, 19:25 UTC)**: on the owner's approval ("Make it public on the vercel.app address") the pull
  request was merged and Vercel built production. Checked on `https://project-t9r95.vercel.app`: 34 routes 200, database
  up, robots `Disallow: /`, models and hero video served, security headers present (`docs/TEST_RESULTS.md` §3a). Not
  checked: a live enquiry, staff sign-in, the reset e-mail.
- **Vercel previews** of two commits: build, environment variables, database reachability, enquiry pipeline, routes,
  mobile widths and media checked (`docs/TEST_RESULTS.md` §3).
- **Fonts**: a forbidden face hard-coded in the home anatomy labels and two canvases was replaced by the role tokens.
- **Media payload**: the eight new stills were 7.2 to 8.0 MB each (60.8 MB); through the provider's resizer they are
  0.2 to 0.8 MB (about 3.5 MB), verified on the preview; the permanent fix is in `scripts/fetch-media.sh`.
- **Launch plan**: `docs/LAUNCH_INSTRUCTIONS.md` (five separate approvals, gates, undo table) and the business and
  legal packet `docs/BUSINESS_LEGAL_REVIEW.md` (twelve decisions, nothing invented).
- **Security findings** S15 to S18 added, live read-only evidence gathered for 001200, the seed accounts and the keys.
- **Tests re-run on the final code**: all suites green (`docs/TEST_RESULTS.md` §1); 240-run matrix and a WCAG 2.2
  target-size check added.
- **Handover documents** updated: this file, `PROGRESS.md`, `docs/WEBSITE_HANDOVER.md`, `docs/IMPLEMENTATION_PROGRESS.md`,
  `docs/DATABASE_ARCHITECTURE.md`, `docs/SECURITY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/TEST_RESULTS.md`,
  `docs/DEPLOYMENT_RUNBOOK.md`, `docs/MOBILE_BACKEND_CONTRACTS.md`.

Earlier work this builds on: staff console (`/admin`), prepared shared-schema hardening (179/179 replica checks),
performance pass, the 410-run route audit and its fixes, QR verification, monitoring and CI, the zod upgrade, the Auth
redirect allow-list, and the effects integration (reviewed and fixed).

## 4b. Passports, arena attendance and stall CCTV (30 Nov 2026)
- **Schema:** written and tested in CI (`supabase/live/tests/run.sh`), but **not applied**:
  `supabase/live/migrations/20261130002000_passport_tokens.sql`. Apply it after 001800, with owner approval.
- **Website:** `/p/[token]`, the activation form, the instructor action sheet with the offline clip queue,
  `/api/stream-token` and `/api/stream-jwks`.
- **Print package:** `scripts/passport-batch.mjs`.
- **Docs:** `docs/PASSPORT_SYSTEM.md` and `docs/CCTV_MEDIAMTX.md`.
- **Until applied:** `/p/<token>` reports that the registry is not connected yet.

## 4c. Lane 5 website pass (8 Dec 2026)

- **Checks:** `npm test` 570 / 570, typecheck, lint (0 errors), build and the browser smoke test (29 / 29) all pass on `lane/5-website`.
- **Legal drafts:** `/terms`, `/refunds` and `/safeguarding` added (text in `lib/content/legal.ts`), each with a visible "Draft, waiting
  for legal review." banner, linked from the footer and listed in the sitemap. They state only what the site already says (fees, due
  date, 30-day pause notice, no online payment yet); every other fact is an `[OWNER TO FILL: …]` marker for counsel.
- **Registration journey:** an end-to-end test (`tests/registration-journey.test.mjs`) runs sign-up → confirmation link → add a child →
  apply → edit → submit → status → "Online payment is not switched on yet", against a fake database that enforces the live column grants.
  Fixed: editing a draft or answering "information required" was refused by the database (the edit sent `kind`); `/register` had no
  create-account link; a parent's account page never pointed to `/enroll`; a refunded fee showed as "Paid"; phone-only accounts were told
  "we sent you a link".
- **Google and phone sign-in:** the code is consistent with the 4 Nov findings being configuration, not code: Google's
  `redirect_uri_mismatch` is the Google Cloud redirect list, and the phone-sign-up 500 is fixed by migration 001500. **Both still need a live check.**
- **Passport and app pages:** the `/p/<token>` page before passports are switched on now reads calmly for a parent with a printed QR
  code; `/verify` sample codes unchanged and passing; `/app` says "Coming soon", what the app will do, and has no store links (no update
  list: the lead form's privacy purpose is replying to an enquiry).
- **Lighthouse (mobile, local build):** accessibility 100 and best practices 93–100 on `/`, `/parents`, `/register`, `/terms`
  (`docs/perf/lighthouse-2026-12-08.json`). The footer credit line's contrast was fixed. SEO reads 66–69 only because indexing is off by design.
- **Docs:** `README.md` deploy section, `docs/LAUNCH_DAY.md` (the owner's launch checklist).
- **Owner only:** domain and DNS, Resend sending domain, Vercel Pro and Supabase Pro, key rotation (S9), the staff account and its
  authenticator, the legal text, the four waiting live migrations (001300, 001700, 002000, 002100, then 002300), search indexing, the
  uptime variable, branch protection, repository visibility.

## 5. Blockers and approvals (24 Oct 2026, history) (exact asks in the final message)

Type: **A** approval, **B** owner signs in or enters a secret personally, **C** business, legal or expert sign-off,
**D** owner's machine or paid account.

| Ref | Item | Type |
| --- | --- | --- |
| B2 | Create the owner's staff account in Supabase Auth (Add user, Auto Confirm); then it is mapped to `SUPER_ADMIN` and the owner signs in personally so the admin console can be tested | B |
| B3 | Branch protection on `main` (the push token has no administration permission; steps in the runbook §6; it matters more now that `main` is deployed); delete any temporary push token still listed | B |
| B4 | Add `https://project-t9r95.vercel.app/**` to the Supabase redirect list (needed only for password-reset e-mails), or ask for the `blackstallion-academy.vercel.app` name to be added to the Vercel project | B |
| A1 | Apply `20261023001200_anon_privacy_hardening.sql` (changes what anonymous clients of the shared project can read; pre-flight clean) | A |
| A2 | Delete the synthetic QA rows (3 enquiries, 2 QR captures, 1 MOU request, 1 document and its PDF; the exact ids are in the approval message) | A (live data) |
| A3 | Seed accounts `…@test.com` including a `SUPER_ADMIN`: ban now (reversible), delete later | A (user data) |
| A4 | Rotate the Resend and Supabase secret keys (staged procedure; the owner pastes the new keys; revoke the old ones only after a synthetic enquiry succeeds) | A + B |
| A5 | Production release: merge pull request #1 into `main` | A (done 24 Oct 2026, 19:25 UTC, `b76131b`) |
| A6 | DNS for `blackstallion.academy` and Resend domain verification | A |
| A7 | Search indexing and analytics switch (with the privacy notice) | A |
| A8 | Vercel Deployment Protection set to "All Deployments" before the first merge (S17) | A (decided: the owner chose a public vercel.app address; the setting remains the way to take it private) |
| A9 | Paid plans: Vercel Pro ($20 per user per month; needed for a commercial site) and Supabase Pro (about $25 per organisation per month; backups; point-in-time recovery is extra) | A (cost) |
| A10 | Second factor for staff (S16) and the decision on repository visibility (S15) | A |
| C1 | ROI calculator assumptions: fee slider ₹24k to ₹72k per year vs the published ₹8,500 per month + GST; "zero CapEx / zero overhead" claims | C |
| C2 | Privacy notice and minors' consent wording (still "draft, pending legal review"); notice region (Seoul vs Mumbai) | C |
| C3 | Equine anatomy notes in `/anatomy`: corrected here, to be signed off by an equine vet or anatomist | C |
| C4 | The remaining business and legal decisions D1 to D12 in `docs/BUSINESS_LEGAL_REVIEW.md` (including the licence for the generated imagery, D8) | C |
| D1 | Turnstile (a free Cloudflare account) and backups (paid plan) | B/D |
| D2 | Self-host the media: run `sh scripts/fetch-media.sh` on the Mac in the project folder (the sandbox cannot reach the CDN), or allow the CDN host for the assistant; then the eight stills are committed as WebP | D |
| D3 | The original image for the `royal` hub thumbnail on `/schools` (the embedded copy is damaged) | D |
| A11 | Supabase Pro ($25 per organisation per month, plus about $10 per month for each further active project in it; the owner buys it) and the media move: images, video, audio and 3D models into Supabase Storage. Approved in principle on 24 Oct 2026 ("Move all to Supabase after upgrading"). **Built and tested 25 Oct 2026, switched off, on the branch `feat/media-on-supabase` (not yet in `main`)**: (0) the branch is pushed and merged into `main` (needs a GitHub write path; the merge is the owner's approval), then the owner (1) upgrades the plan, (2) runs `output/media-upload/upload-media.command` on the Mac, (3) sets `NEXT_PUBLIC_MEDIA_BASE_URL` in Vercel and redeploys; undo = remove the variable and redeploy. Steps and costs: `docs/MEDIA_HOSTING.md` | A (cost) + D |

## 6. Not done on purpose (24 Oct 2026, history)

- Mobile apps, Field Ops app, standalone Command Center (out of scope).
- The HTML prototypes "The Art of the Peg" and "One Conversation. Two Bodies" were integrated by the effects session as
  `PegRun` (`/tournaments` §3) and `DualBody` (`/anatomy` §1b); this work reviewed and fixed them.
- Pre-existing, left for a design decision: on phones up to 430 px the home finale's motto and "Begin at reel one" sit
  over the horse silhouette (options: shorter copy on phones, a different crop, a darker band).
- Unreferenced media (about 280 MB) not deleted (needs approval; no effect on page speed).
- Beyond the vercel.app address nothing is public: no custom domain, no search indexing, no live payment, no branded
  e-mail. The merge of 24 Oct 2026 (19:25 UTC) was approved by the owner; the launch itself changed no live data.
