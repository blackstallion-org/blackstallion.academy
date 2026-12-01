---
name: verify
description: How to run and drive the BSAH site to verify a change at runtime (build, start, skip the intro, reach a section, capture evidence). Use when asked to verify or check a change works in the real app.
---

# Verify a BSAH change in the running site

1. **Build and start** (production; a dev server is slow and differs):
   `npm ci` (first time), `npm run build`, then `npx next start -p 3100`.
   Kill old servers first with `pkill -f next-server` (the process is named `next-server`, not `next start`; a stale one keeps
   serving old HTML whose chunks 500 after a rebuild, which looks like the error page "This chapter slipped the gate").
2. **Forms that deliver** (enquiries, /vote): start a loopback receiver on 127.0.0.1 and run the server with
   `LEAD_WEBHOOK_URL=http://127.0.0.1:<port>/hook`; with no backend configured the forms honestly answer "not connected".
3. **Skip the first-visit loader and intro film** in every Playwright context:
   `context.addInitScript(() => { sessionStorage.setItem("bsah-loaded", "1"); sessionStorage.setItem("bsah-intro-seen", "1"); })`.
   Without it the home page shows only the intro for ~20 s.
4. **Reach lazy sections**: the home page and chapters mount sections as they near the viewport, so scroll the whole page in
   600 px steps first, then `scrollIntoView` the target. `networkidle` never settles on pages with looping video: use `load`.
5. Drive at 390x844 (`isMobile`, `hasTouch`) and 1440x900; screenshots at deviceScaleFactor 1 for checks. Page text set in caps
   by CSS comes back uppercase from `innerText`: match case-insensitively.
6. Useful hooks: `[data-lab="pct"|"support"|"count"]` (the /anatomy stride readout), `iframe[src*="matrix"]` (the /anatomy
   research panel, a static HTML page), `section#marwari-film` (/legend film), `[aria-label="The four cadet ranks"]` (home rank
   pins), `.brass-trace` (gold button light), `/sitemap.xml` (every public route, for text sweeps).
7. Postgres tests for migrations: `runuser -u nobody -- bash -c "cd /tmp && TMPDIR=/tmp supabase/tests/run.sh"` (needs the repo
   readable by `nobody`; initdb refuses root).
