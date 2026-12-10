# Environment variables (24 Oct 2026)

Values never appear in git, logs or documentation. Local values live in the git-ignored `.env.local` on the Mac;
deployed values live in Vercel → Project `blackstallion-academy` → Settings → Environment Variables, marked
**Sensitive** (write-only after saving). `.env.example` is the template.

Legend — **Set**: present in Vercel for Production + Preview today. **Unset**: deliberately empty. **Optional**: only
when the feature is wanted.

## Core services

| Variable | Scope | Status in Vercel | Used by | Notes |
| --- | --- | --- | --- | --- |
| `SUPABASE_URL` | server | Set | lead intake, rate limits, `/verify`, staff auth, storage | `https://<ref>.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | server | Set | same | new-format publishable key; sent only as `apikey`; RLS applies |
| `SUPABASE_SECRET_KEY` | server | Set | storing generated MOU PDFs in `private-documents` | bypasses RLS: server only, never `NEXT_PUBLIC_`. **Rotate** (it was pasted in a chat) |
| `STREAM_JWT_PRIVATE_KEY` | server | Not set | signing 15-minute stall-cam playback tokens (`/api/stream-token`, `/api/stream-jwks`; docs/CCTV_MEDIAMTX.md) | RSA 2048+ PKCS#8 PEM (`\n` escapes allowed); server only, never `NEXT_PUBLIC_`. Without it the stream routes answer 503 |
| `STREAM_BASE_URL` | server | Not set | the MediaMTX relay's HTTPS origin, returned with each playback token | e.g. `https://cctv.blackstallion.academy` |
| `RESEND_API_KEY` | server | Set | staff notifications, optional receipts, error alerts | **Rotate** (it was pasted in a chat) |
| `LEAD_NOTIFY_EMAIL` | server | Set | notification recipients (comma separated) | must be the Resend account owner until the domain is verified |
| `RESEND_FROM` | server | Unset | sender | after domain verification: `Black Stallion Academy <office@blackstallion.academy>` |
| `RESEND_CONFIRMATIONS` | server | Unset | applicant receipts | `1` only after domain verification and privacy-notice sign-off |
| `FORMSPREE_ENDPOINT` | server | Set | inbox/backup copy of every validated enquiry | `https://formspree.io/f/<id>` |
| `RATE_LIMIT_SALT` | server | Set | hashing client addresses for rate limits | random, 32+ chars |
| `TRUSTEE_SESSION_SECRET` | server | Set | `/schools/access` trustee sessions | random, 32+ chars |
| `TRUSTEE_INVITATIONS_JSON` | server | Unset (`[]`) | trustee invitations | SHA-256 hashes of invitation codes only |

## Behaviour switches

| Variable | Scope | Status | Effect |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_ALLOW_INDEXING` | build | Unset | Unset: the production deployment is indexed, nothing else (9 Dec 2026). `0` = take the whole site out of search engines; `1` = force indexing (never on previews). See docs/SEO.md |
| `NEXT_PUBLIC_SITE_URL` | build | Unset | base for auth e-mail links (set `https://www.blackstallion.academy` on Production); when empty the request origin is used (works on previews). Canonical URLs do not read it: they are fixed to www in lib/seo/site.ts |
| `NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS` | build | Unset | `1` loads Vercel Speed Insights (real-visitor Core Web Vitals; enable Speed Insights in Vercel first) |
| `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` | build | Unset | optional ownership tokens for Search Console / Bing Webmaster (`<meta>` tags); not needed when the DNS TXT record is used |
| `NEXT_PUBLIC_VERCEL_ANALYTICS` | build | Unset | `1` loads cookieless Vercel Web Analytics (enable Analytics in Vercel first; owner/privacy decision) |
| `ERROR_ALERT_EMAIL` | server | Unset (optional) | alert e-mail for server errors, throttled to one per route/error every 15 minutes |
| `NEXT_PUBLIC_LOCAL_MEDIA` | build | Unset | `1` serves the PNG masters (Mac only); deployments use the WebP copies in git |
| `NEXT_PUBLIC_MEDIA_BASE_URL` | build | Unset (the switch is off) | `https://<project>.supabase.co/storage/v1/object/public/website-media`: stills, 3D models, video and audio load from that public bucket instead of from this site (`/images`, `/media`, `/models`, `/video`, `/audio`). Public address, not a secret (do not mark Sensitive). Read at build time: redeploy after changing it; remove it and redeploy to go back. An invalid value (not a clean `https://` address) is ignored. Steps and costs: `docs/MEDIA_HOSTING.md` |
| `NEXT_PUBLIC_STALLION_MODEL` | build | Unset (optional) | commissioned 3D model URL for the hero |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` | build + server | Unset | Cloudflare Turnstile bot check on all forms; set both or neither (needs a Cloudflare account) |
| `LEAD_WEBHOOK_URL` + `LEAD_WEBHOOK_SECRET` | server | Unset (optional) | extra POST per enquiry (CRM/Zapier); receiver must de-duplicate on `idempotency-key` |
| `RESEND_API_URL` | server | Unset | test override only |

## Provided by the platform (do not set)

`VERCEL_ENV` (production/preview/development), `NODE_ENV`.

## Test-only (never set in Vercel)

`BSAH_PLAYWRIGHT_MODULE`, `BSAH_E2E_PORT`, `BSAH_TEST_URL`, `BSAH_TEST_PORT`, `BSAH_TEST_OUTPUT`, `BSAH_CHECK`,
`BSAH_BROWSER_CHANNEL`, `BSAH_MOTION_*`, `BASE_URL` — used by `scripts/` and CI.

`BSAH_ALLOW_LOCAL_IMAGE_HOST=1` lets the image optimizer fetch from a stand-in media bucket on `127.0.0.1`
(`scripts/e2e-media.mjs`, `tests/asset.test.mjs`). It switches on Next's `dangerouslyAllowLocalIP`, so it must never be set
in Vercel.

## Used by the media upload tool (on the owner's Mac, never in Vercel)

`scripts/upload-media.mjs` reads `SUPABASE_URL` (or `NEXT_PUBLIC_SUPABASE_URL`) and `SUPABASE_SECRET_KEY` (or the older
`SUPABASE_SERVICE_ROLE_KEY`) from the environment or from `.env.local`, and otherwise asks for the key at a hidden prompt.
The key is sent only to the project's own address, never printed and never saved. `BSAH_UPLOAD_BACKOFF_MS` (tests only)
shortens the retry delays.

## GitHub repository settings (not env vars)

| Name | Kind | Purpose |
| --- | --- | --- |
| `UPTIME_URL` | Actions **variable** | base URL probed every 30 minutes by `.github/workflows/uptime.yml` (set it at launch) |

## Payments (wired, switched off by leaving the keys empty)

`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (server). Corrected 9 Dec 2026: these are no longer
"reserved". Setting **all three** switches the enrolment-fee "Pay" step on in `/enroll` (`lib/registration/razorpay.ts`,
`razorpayConfigured()`), and `/api/payments/razorpay` starts accepting signed webhook events; only a verified webhook can
mark a fee paid. Leave all three empty until the owner has approved taking payments and the merchant account exists, and
use Test Mode keys first. `RAZORPAY_API_URL` is a test-only override, ignored unless it is https on `api.razorpay.com`.

## Stall-camera tokens (not configured)

`STREAM_JWT_PRIVATE_KEY` (server; PKCS#8 PEM, RSA 2048 or larger) signs the 15-minute tokens from `/api/stream-token`
(public keys at `/api/stream-jwks`); `STREAM_BASE_URL` is the camera gateway's https address. Without the key, streaming
answers "not configured". Leave both empty until a camera provider is chosen.

## Bot check switch

`TURNSTILE_REQUIRED=1` (server): once both Turnstile keys are set, a missing secret refuses the forms instead of skipping
the check. Unset by default, so the site works before the keys exist.

## Rotation procedure (staged)

1. Create the replacement key (Resend → API Keys; Supabase → Settings → API Keys → new secret key).
2. Update `.env.local` on the Mac and the Vercel variable (Production + Preview), redeploy.
3. Verify: one synthetic enquiry reaches Supabase, Formspree and Resend (Vercel Logs: `lead.received` with channels).
4. Only then revoke the old key — after confirming no other app (e.g. the operations apps) uses it. Revocation needs
   the owner's approval.
