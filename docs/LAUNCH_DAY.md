# Launch day: the owner's checklist

Written 8 December 2026 (Lane 5). Plain steps, in order. Each step says who does it and how you know it worked.
Details live in `docs/LAUNCH_INSTRUCTIONS.md` (approvals and undo steps), `docs/DEPLOYMENT_RUNBOOK.md` (branch protection
settings, backups, incidents) and `docs/ENVIRONMENT_VARIABLES.md` (every setting by name).

Never paste a key, a password or a database link into a chat, an issue, a commit or a document: this repository is public.
Keys go only into Vercel's Environment Variables screen or Supabase's dashboard.

Today the site runs at the Vercel address (`*.vercel.app`). `blackstallion.academy` does not point at it yet.

---

## Before the day

1. **Rotate the two keys that were shared in a chat on 23 October** (security finding S9), or confirm they were rotated.
   - Supabase: Project settings → API keys → create a new secret key, delete the old one.
   - Resend: API keys → create a new key, delete the old one.
   - Put each new value into Vercel → Project → Settings → Environment Variables (`SUPABASE_SECRET_KEY`, `RESEND_API_KEY`),
     Production only, marked Sensitive. Redeploy.
   - Done when: the old keys no longer appear in either dashboard and an enquiry from `/contact` still arrives.

2. **Pay for the plans the business needs.**
   - Vercel **Pro** (Hobby is for non-commercial use only).
   - Supabase **Pro** (daily backups and no pausing).
   - Done when: both dashboards show the paid plan.

3. **Sign off the three draft legal pages with your lawyer.** `/terms`, `/refunds` and `/safeguarding` carry a
   "Draft, waiting for legal review." banner and every unknown fact is marked `[OWNER TO FILL: …]`. The text lives in
   `lib/content/legal.ts`. When counsel approves, a developer fills the markers and removes the banner.
   Also confirm the privacy notice (`/privacy`) with counsel.

4. **Create the staff account and add an authenticator.**
   - Sign in once at `/admin/login`, then open `/admin/mfa` and scan the QR code with an authenticator app
     (Google Authenticator, Microsoft Authenticator, 1Password…). Every staff account does this.
   - In Supabase → Authentication → Settings: turn on **leaked-password protection**.
   - Done when: signing in to `/admin` asks for the six-digit code.

5. **Add the site address to Supabase's sign-in settings.** Supabase → Authentication → URL configuration: Site URL
   `https://blackstallion.academy`, and add `https://blackstallion.academy/auth/confirm` and the Vercel address's
   `/auth/confirm` to the redirect list. For Google sign-in, add Supabase's own callback address (shown on the Google
   provider screen) to the Google Cloud console's "Authorised redirect URIs" (this is what failed on 4 November).

## On the day

6. **Connect the domain.** Vercel → Project → Settings → Domains → add `blackstallion.academy` and `www.blackstallion.academy`.
   Vercel shows the records to add.

7. **Change DNS** at the company where the domain is registered:
   - an **A** record for `blackstallion.academy` and a **CNAME** for `www`, exactly as Vercel shows;
   - **do not touch the mail records** (MX, SPF, DKIM): the academy's own mailbox must keep receiving mail.
   - Done when: Vercel shows both domains as "Valid" and `https://blackstallion.academy` opens the site with a padlock.
     DNS can take up to a few hours.

8. **Set up the e-mail sending domain** (Resend), so receipts come from the academy's own address:
   - Resend → Domains → add a sending subdomain such as `updates.blackstallion.academy`; add the DNS records it shows.
   - When Resend says "Verified", set `RESEND_FROM` in Vercel (for example `Black Stallion Academy <office@updates.blackstallion.academy>`).
   - Leave `RESEND_CONFIRMATIONS` empty until counsel has approved the privacy notice; then set it to `1`.
   - Set `NEXT_PUBLIC_SITE_URL` to `https://www.blackstallion.academy` (Production; www is the main address, the bare
     domain redirects to it). Redeploy.

9. **Apply the four waiting database changes, in this order** (Supabase → SQL editor, one file at a time, each read
   through first; a developer can do this with you). Files are in `supabase/live/migrations/`:
   1. `20261029001300_bsah_media_library.sql` (media library)
   2. `20261106001700_motion_lab.sql` (gallery and motion-lab feed)
   3. `20261130002000_passport_tokens.sql` (Sovereign Passports; it needs 001400 and 001800, which are already live)
   4. `20261201002100_school_votes.sql` (the `/vote` campaign)

   Then, only after `SUPABASE_SECRET_KEY` is set in Vercel production and the site is deployed:
   5. `20261205002300_rpc_execute_revoke.sql` (takes the intake functions away from the public key).

   Also check whether `20261104001500_phone_and_oauth_signup.sql` is live: without it, signing up with a phone number fails
   (recorded on 4 November). Each file's header says what it needs before it; the rollback files are in `supabase/live/rollback/`.
   After 002000: run the passport batch `insert.sql` (from `scripts/passport-batch.mjs`) once.
   Done when: `/gallery` shows its feed, `/vote` records a vote, and a printed passport opens its activation page.

10. **Open the site to the public.** Vercel → Deployment Protection: turn it off for Production only.

## A day or more later

11. **Search engines (changed 9 Dec 2026, owner's decision).** Indexing is now automatic on the production deployment
    (Vercel's own `VERCEL_ENV=production`); previews, the `vercel.app` addresses and local builds stay out. Nothing to set.
    To take the whole site out of search engines again: `NEXT_PUBLIC_ALLOW_INDEXING` = `0` (Production), redeploy.
    Then, in Google Search Console: submit `https://www.blackstallion.academy/sitemap.xml`, inspect `/` and press
    "Request indexing". In Bing Webmaster Tools: "Import from Google Search Console". Full steps: `docs/SEO.md`.
    Done when: `https://www.blackstallion.academy/robots.txt` allows crawling and lists the www sitemap.

12. **Turn on the uptime monitor.** GitHub → repository → Settings → Secrets and variables → Actions → Variables →
    `UPTIME_URL` = `https://www.blackstallion.academy`. Run the "uptime" workflow once by hand (Actions tab). Optionally add a
    free external monitor as a second path.

13. **Protect `main`.** GitHub → Settings → Branches → add a rule for `main`: require a pull request and the `verify`,
    `database` and `e2e` checks; no force pushes. Exact settings: `docs/DEPLOYMENT_RUNBOOK.md` §6.

14. **Decide whether the repository stays public.** It is public today. Nothing secret is in it, but it shows how the
    site and database are built. GitHub → Settings → General → Danger zone → Change visibility. (Vercel keeps deploying
    from a private repository.)

15. **Turn on online payment only when you are ready.** Payment (Razorpay) is built and switched off: parents see
    "Online payment is not switched on yet." To switch it on, set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and
    `RAZORPAY_WEBHOOK_SECRET` in Vercel, add the webhook in Razorpay, and fill the refund terms on `/refunds` first.

## Only the owner can do

Domain and DNS · paid plans · every key and secret · the staff account and its authenticator · the legal text of
`/terms`, `/refunds`, `/safeguarding` and `/privacy` · applying migrations to the live database · Google Cloud and Supabase
sign-in settings · repository visibility and branch protection.
