# Build progress

Single source of truth: `docs/BLUEPRINT.md`. Each session ends with lint, typecheck and build passing.

- [x] **Session 0: repo setup.** Docs converted to `docs/`; Next.js 16.4, React 19.3, Tailwind 4; `CLAUDE.md`.
- [x] **Design system v1** and the one-page "film" (superseded).
- [x] **Session 9 Oct 2026 · Blueprint + multi-page build.**
  - `docs/BLUEPRINT.md`: first principles (six truths), the reel grammar, design system, 62 layout archetypes, full copy for every page, Higgsfield prompts, claims ledger, client conflicts, master prompt.
  - New type system (Kalnia / Newsreader / Mona Sans / Martian Mono), self-hosted from Fontsource tarballs; Bodoni/Barlow/JetBrains removed.
  - 43 new Higgsfield stills (86 credits) + the 14 from the first set, keyed in `lib/content/media.ts`; `scripts/fetch-media.sh` regenerated.
  - Home rebuilt as the 15-section trailer (Hook → Proof → Convert, two intermissions).
  - Pages: `/legend` (11 chapters from the Marwari documentary research), `/anatomy`, `/science`, `/why`, `/curriculum`, `/fleet`, `/cadets`, `/parents`, `/safety`, `/schools` (+ 3 hub pages, `/schools/mou`), `/verify` (+ 3 records with printable diploma), `/tournaments` (+ 3 events), `/command`, `/journal` (+ 6 articles), `/contact`, `/about`, 404. Redirects from the PDF routes.
  - Forms: `LeadForm` + server action (`app/actions.ts`, zod), brass-seal confirmation. Not persisted until Supabase.
  - Project skill `.claude/skills/bsah-film-direction`.
- [x] **QA pass (same day).** Every route screenshotted at 390 and 1440 (plus 768/1024 text-clipping audit, reduced motion, keyboard focus). Fixed:
  - Clipped headlines: `/anatomy` title rebuilt as a catalogue page (full-width title, plate sized to share the screen, label card), breed-standard heading stacked; `/legend` "Victory." on phones.
  - Overlaps: legend chapter rail is ticks-only (name on hover/focus) and hides outside chapters; parents rail moved under the copy; route map copy flows below the map on phones; Shield columns on home and `/safety` no longer wrap or misalign; `/safety` number wall fits four up; home Ledger constellation stays inside the frame.
  - Science title overlay registered to the real `science-rider.png` (rider's spine at x≈54.6) and kept clear of the headline; hidden on phones.
  - Snap scrollers keep the gutter (roll of honour, milestone reels); revival year labels centred on their points; podium cup pinned to the scene as a detail plate; fixtures status no longer wraps; `/command` types an opening question; terminal input has a visible focus state.
  - Blood used once on `/legend` (the vow); "Death." is now dust, Marwar on the route map gold.
- [x] **Session 11 Oct 2026 · Chairman's directives (4 PDFs) applied across the site.**
  - **Reel 05 · the 13-Pillar Sovereign Ledger** (Directive 04 §1): `lib/content/curriculum.ts` rewritten — 13 pillars (9 foundations + 4 BSAH tactical disciplines) with skill / trait / sub-copy, three phases (Foundation, Crucible, Sovereign Command); ranks updated to the Section-8 milestones and insignia (Lancer now carries pillars 10–13). New `components/sections/curriculum/CodexVault.tsx` (Option A "Codex Vault": staggered copper-rimmed tiles, one-at-a-time expansion with gold rim ignition, aria-expanded buttons, reduced-motion fallback) replaces the old 12-pillar grid.
  - **45-minute military session protocol + campus schedule** (Master Refinement §9): class segments 0-10/10-25/25-35/35-45; batches now Dawn Patrol / Twilight Batch / Sunset Command / Weekend Circuit with focus column; pricing Core ₹8,500 + GST, Sovereign Elite ₹12,500 + GST, onboarding kit ₹5,000 + GST (parents receipt recalculated).
  - **Reel 02 telemetry** (Directive 04 §2): every hotspot carries a mono HUD metric; ears and neck copy per the directive (180° acoustic swivel, cervical biomechanical lever).
  - **Reel 13 terminal** (Directive 04 §3 + Refinement §10): boot line "v2.4 | LATENCY: 12ms | STPCI ENCRYPTED NODE … BSAH National Registry"; four preset chips (CapEx & revenue share, Insurance & safety record, STPCI accreditation, Curriculum & class timings) with the directive answers; faculty answer adds 61st Cavalry JCOs/NCOs + RJ/PB/HR/TS federations.
  - **Contact gates** (Directive 04 §4): Gate 01 Enrol a Cadet (zone + tier selects, kit note), Gate 02 Partner Your Campus (acreage + capacity, "Request campus blueprint"), Gate 03 Board Audit (date + slot, "Confirm board audit"); `?gate=partners` maps to schools.
  - **Zero-CapEx flip** (Directive 04 + Pan-India): BSAH funds/builds/operates, school earns 25–30% quarterly — schools model, simulator (annual-share dial replaces payback clock, "Your capital ₹0"), MOU clause 2, home teasers, command answers.
  - **Pan-India regional architecture**: all named schools (DPS, Oakridge, HPS) removed site-wide; hubs renamed to Zone 01A/01B/01C codenames (slugs changed, fleet/records/academy/tournaments updated); standings by zone codename; new `PanIndiaNetwork` section on /schools with the six-zone Sovereign Hub Network and the benchmark copy.
  - **Reel 01 origins** (Refinement §3): mythological opening replaced with "Eight hundred years in one bloodline" + the three theories of origin (directive copy); home story frame updated.
  - **The Traditional Lore of the Bards** (Refinement §4): omens/dance chapters rebuilt as a lore ledger — Kala, hair whorls, Nukra, Nachni — each pairing Traditional Lore with a BSAH Neutrality Insight; the black-horse vow kept; chapters renumbered (10 chapters now).
  - **Sovereign Crucible** (Directive 1, Variant B): new section on /why — desert endurance, the three crises (focus / agility / agency, in frost), the stallion answer, the closing triplet.
  - **Studbook colour registry** (Refinement §5): six official coats with hexes on /fleet.
  - **Uniform spec** (Refinement §7): tailor's-docket section on /cadets.
  - **Palette** (Refinement §1): tokens aligned to the directive — night #0F0E0D (obsidian), umber #1A1A18 (deep charcoal), gold #D4AF37 (burnished), new `copper` #B87333; all hardcoded night/gold RGBs swept.
  - Verified: lint, typecheck and `next build` pass (build run in the cloud sandbox; the local VM has no npm egress for the linux SWC binary); all touched routes screenshotted at 390/1440 and the new sections reviewed.
  - **Deferred (needs assets/decisions):** the interactive 3D WebGL stallion hero (no GLB model yet — tracked below), the audio engine (432 Hz drone, stallion breath, keystroke cues: files don't exist; no dead toggle shipped), cryptographic passport logging (marketing copy only in terminal answers).
- [x] **Session 11 Oct 2026 (later) · Honesty pass.**
  - Terminal is now labelled DEMO MODE; removed "LATENCY 12ms / ENCRYPTED NODE / National Registry" boot lines and the unevidenced "zero major injuries", "14,800 hours", "₹10 lakh insurance", "fully sanctioned" and "cryptographically logged" claims (command.ts, home.ts, academy.ts, command and safety pages). Insurance, injury records and STPCI sanction read "being confirmed" until documented.
  - Lead form no longer promises a reply: confirmation says the form is a preview and nothing was saved (stamp reads PREVIEW). Terminal fallback likewise.
  - Demo cadets renamed to callsigns (Cadet Alpha/Bravo/Charlie), sample EFI numbers marked SAMPLE, "Seal verified" replaced with "Sample record · demo data" on /verify.
  - Hero: mouse-only cursor drift on the photograph (springed, 26/16 px), absent under reduced motion and on touch.
  - Checked: eslint and `tsc --noEmit` pass. `next build` could not run on the Mac (no linux-arm64 SWC binary); not screenshotted.
  - **Codex Vault phase tabs** (A + B hybrid): All / I Foundation / II Crucible / III Sovereign Command filter the 13 tiles; ARIA tabs with arrow/Home/End keys; pillar names 4 and 6 aligned to the client table. Lint and tsc pass; not screenshotted, no build run.
  - **Blender stand-in horse:** `public/models/marwari-proxy.glb` (45k tris, 0.85 MB) built headlessly with Blender 5.0.1 from `docs/reference/3d/build_marwari.py` (+ `.blend`, preview PNG). Stylised proxy only (arched neck, inward-curving lyre ears, obsidian coat); NOT hero-grade and not wired into the site (no three.js dependency yet). Replace with a commissioned or licensed Marwari GLB at `public/models/marwari.glb`.
- [ ] **Run `sh scripts/fetch-media.sh` on the Mac**, set `NEXT_PUBLIC_LOCAL_MEDIA=1`, then re-screenshot every page at 390/1440 and tune focal points and hotspot positions against the real stills (science overlay already registered).
- [ ] **Client answers** (Blueprint Part 10): minimum age and the Chairman's letter still open. (Funding model and school names settled by the 11 Oct directives: BSAH funds at zero CapEx; zone codenames, no named schools.)
- [ ] **3D stallion** (optional): GLB in `public/models/marwari.glb` + `components/three/StallionViewer.tsx`, falls back to the specimen plate.
- [ ] **Supabase**: 11 tables + `leads`, RLS, seed from `lib/content/*`, wire `LeadForm`, `/verify`, standings, Command AI.
- [ ] **Payments** (`/pay`, Razorpay) and the parent app.
- [ ] **Commissioned photography** replaces every placeholder one-for-one.

## Session 10 Dec 2026 · SEO launch verified on the live site; audit follow-ups

- **Live, after PR #55 merged** (`a78d04d`; fetched through Firecrawl without a cache):
  - `robots.txt` allows crawling, disallows the private areas, and names `Host` and `Sitemap` on www.
  - `sitemap.xml` lists 53 www URLs.
  - All 53 sitemap pages answer 200 with: a title of 60 characters or less and a description of 160 or less, a www canonical, no robots noindex, one `<h1>`, and structured data that parses.
  - Structured data: WebSite on every page, EducationalOrganization on `/`, BreadcrumbList on 17 pages, Article on the 5 journal posts.
  - `/anatomy` looked like it had a noindex and a second `<h1>`, but both come from Firecrawl pasting in the embedded `/anatomy/matrix.html` frame, which is noindex on purpose. The page itself passes.
  - `/admin/login` sends `noindex, nofollow`. The bare domain lands on www. `/manifest.webmanifest` answers 200.
- **`scripts/seo-check.mjs` now also checks:**
  - the fields each structured-data type needs (`checkJsonLd`)
  - every internal link (66 targets, 0 broken)
  - pages that no other page links to
  - The e2e smoke test fails on any of these.
- **`/worlds` was the only page nothing linked to.** It is out of the menus by the owner's choice, so it is now listed on `/site-index` only. `tests/seo.test.mjs` requires every sitemap page to appear on `/site-index`.
- **Redirects:** all 18 fixed redirects in `next.config.mjs` end on a 200 within at most two hops.
- **Lighthouse (mobile, lab):**
  - Accessibility and SEO score 100 on `/`, `/parents`, `/schools`, `/safety`, `/tournaments` and `/site-index`.
  - `/tournaments` performance was 37, because its 3D medal is drawn in software on a machine without a GPU, as Google's renderer is.
  - Crawlers now get the still medal picture (`components/3d/ModelPlate.tsx`). Run as Googlebot: 71, with 210 ms of blocking time instead of about 160 s. Visitors still see the 3D medal.
- **Blocked:**
  - Rich Results Test: it asks for a sign-in.
  - Search Console and Bing Webmaster: no signed-in browser.
  - Real-visitor Core Web Vitals: need Speed Insights.

## Session 9 Dec 2026 · SEO and Google indexing (branch `claude/brave-mccarthy-ftd7mc`)

- **Causes found:** production robots blocked all crawlers, and canonicals pointed at the bare domain, which redirects to www.
- **Indexing:**
  - One origin, `https://www.blackstallion.academy` (`lib/seo/site.ts`).
  - `indexingAllowed()` is true on Vercel production only. `vercel.app` hosts send noindex.
  - Private routes are disallowed and noindexed.
  - The proxy's redirects and the API and auth routes send `X-Robots-Tag`.
- **Sitemap:**
  - Moved to www.
  - `/register` and `/site-index` added; `/motion-lab` removed.
  - Journal posts carry their dates.
- **Page metadata:**
  - Search-led titles (≤ 60 characters with the suffix) and descriptions (100–160 characters) on every public page.
  - Root title: "Black Stallion Academy of Horsemanship · Horse Riding India". It is told apart from a Kochi school of a similar name.
- **Structured data:**
  - `components/seo/JsonLd.tsx` and `lib/seo/schema.ts`.
  - WebSite on every page; EducationalOrganization on `/`.
  - Breadcrumbs on history, story, journal, school and tournament pages; Article on journal posts.
  - No phone, address, reviews or invented dates.
- **Crawlable links and app icons:**
  - `/site-index` lists every public page, built from `site.ts`, and is linked in the footer small print.
  - `app/manifest.ts` and `public/icons/icon-192.png` / `icon-512.png`.
- **Crawlers and headings:**
  - Crawlers skip the intro film and loader (`lib/opening/crawler.ts`).
  - `/anatomy` now has one `<h1>`: Headline gained a `headingLevel` prop.
- **Tests and docs:**
  - `tests/seo.test.mjs`; `scripts/seo-check.mjs`, run in e2e and against any host with `--base`.
  - `docs/SEO.md` covers how indexing works, the keyword strategy and the owner's steps. LAUNCH_DAY step 11 rewritten; env docs updated.

## Session 8 Dec 2026 · Lane 5: website launch readiness (branch `lane/5-website`)

- Draft legal pages `/terms`, `/refunds`, `/safeguarding` with the "Draft, waiting for legal review." banner (`lib/content/legal.ts`,
  `components/site/LegalDraftPage.tsx`); footer small print and sitemap; `tests/legal-pages.test.mjs`.
- Registration journey test (`tests/registration-journey.test.mjs`, fake database `tests/helpers/fake-registration-db.mjs` that reads
  the live column grants). Fixes: edit of a draft sent `kind` (refused by the database); `/register` create-account link; parent next step
  to `/enroll`; refunded fee no longer shown as paid; phone-only wording on `/sovereign`.
- `/p/<token>` calm page before passports are switched on; `/app` "Coming soon", what it will do, no store links (`tests/launch-pages.test.mjs`).
- Footer credit line contrast (Lighthouse accessibility 100 on `/`, `/parents`, `/register`, `/terms`).
- Docs: README deploy section, `docs/LAUNCH_DAY.md`, PRODUCTION_READINESS §4c.
- Checks: 570 / 570 unit, typecheck, lint 0 errors, build, e2e 29 / 29; screenshots at 390 and 1440 reviewed.

## Session 3 Dec 2026 · Gold light on main buttons only; /legend bottom bar removed

- **Owner's screenshots (phone):** the Marwar Journey act bar at the foot of /legend ("I · THE LAND … I II III IV"), the three "Choose your door" chips with the travelling gold light, and the Door 03 picture (a rider in a white shirt). Asked: remove the bottom navigation, keep the gold effect only on the main buttons, and a Gemini prompt for Door 03.
- **Gold light:** `BrassBorder` has a `glow` prop (default true). `glow={false}` draws the same square brass-bordered button with no canvas, no observers and no animation. Kept on the filled gold primary buttons (`Cta` solid, "Historical Timeline", "Begin the journey", the first closing button), the header "Enrol a cadet" and the form submits. Quiet now: `Cta` ghost, the three door chips, the other two closing buttons, "Illustrated Chronicle", "Watch the film", the journey footer links and reading toggle, MoU "Download PDF", the Sovereign Gallery toolbar and "Close full screen", "Back to the home page" on the error page.
- **Bottom bar:** the `phoneBar` in `MarwariJourney.tsx` and its CSS are gone. The side rail of act links (1600 px and wider) stays.
- **Test:** `tests/film-move-buttons.test.mjs` now asserts the new rule (which buttons keep the light, which are quiet, no bottom bar).
- **Checked:** production build; `/` at 390 and 1440 px (no canvas in the door chips), `/legend` at 390, 1024 and 1440 px (no fixed bottom element; only "Enrol a cadet", "Historical Timeline" and "Begin the journey" are lit), reduced motion, keyboard focus ring on the quiet buttons. Not caused by this change: `/schools` scrolls 6 px sideways at 390 px (canvases of the two filled "School Board & Partnership Brief" buttons and a photo reach past the edge); the other session's `overflow-x: clip` on `<main>` fixes it once pushed.
- **Door 03 image:** prompt given in chat (REF-A, REF-B, REF-D attached, 4:5, navy uniform, fastened black helmet, lyre ears, modern campus). Not installed yet: waiting for the owner's picture.

## Session 2 Dec 2026 · Specimen plate: the second point had no card; one numbering source

- **Owner's screenshot (phone, /anatomy and the home plate):** the pill read 3/7 over a card numbered 4/7. Reproduced on a production build: stepping through the seven points, the second one ("neck") showed a pin and a pill but **no card**, because its card was keyed `poll` while its hotspot is `neck`.
- **Fix:** the card is keyed `neck` (text unchanged, still "The Poll & Crest"); `platePoints()` in `lib/content/anatomy.ts` is now the one list the pill bar, the pins on the film and the card header read their number and total from (`SpecimenPlate.tsx`), so they cannot disagree; a hotspot with no card is left out rather than shown empty. The gold-outline pill look is unchanged.
- **Test:** `tests/anatomy-plate.test.mjs` (every hotspot has a card; the seven are in head-to-tail order; pill, card and total agree; a subset keeps consecutive numbers; the home plate's points all exist).
- **Checked:** production build, Next stepped through all seven points on /anatomy at 390 and 1440 px and on the home plate at 390 px: pill and card numbers match for all seven and every point opens a card.
- **Other sessions:** the owner asked to remove the torn-paper horse reveal and the card-deck animation and keep the old versions. Neither exists on main; both are unpushed work of the session "Map and plan tasks", so it was told (message) rather than edited from here.

## Session 30 Nov 2026 (later) · The owner's 31 Gemini images: 29 installed, 2 held

- **Reviewed** every image against its prompt's reject list (contact sheets, then zoomed on ears, hands, coats and lettering).
  29 accepted. **Held:** both history posters (`poster-india-v2`, `poster-world-v2`): India is nearly the current poster and World
  put an Indian fort where the brief asked for a palace below snow mountains; both are 1376 px against the current 2400 px on a
  full-screen poster with a slow zoom. The current posters stay (the brief said keep them unless clearly better).
- **Installed** with `node scripts/gemini-image.mjs --install` (WebP q82 + AVIF, no API call). The images are about 1K (the Gemini
  app's output); fine for every slot used, none is upscaled.
- **Wired:**
  - /fleet: the twelve studbook portraits in the registry rows and each stallion's studbook page (`fleetPortraits`); frame III is
    the gloved hand (`covenantTouchGlove`). The studbook page's portrait frame now uses `tone-photo`, so the name reads in ivory on
    the light studio backdrop (it was dark ink with a black shadow).
  - /legend: Desert Ancestry scenes 01, 03, 04, 05 (credit stays "Illustration"); phone focal points set so the subject stays in
    frame at 390 px.
  - /safety: the saddle-room plate (`safetySaddleRoom`). /cadets: the title card with corrected ears.
  - /science: "Every stride" frames I–V are cadets with their horses; the gallery credit now reads as the site's AI note
    ("AI-generated illustrations of the academy concept. The people and horses are fictional.") instead of the photographers' line.
  - /equipment: the tack image is the instructor (`equipmentSaddling` → `equipment-tack-fit.webp`), and the copy beside it says
    "an instructor shows" (it said "a groom"); carousel slide 4 is the studio horseshoes; the Leather, Sage and Chestnut tiles use
    the studio saddle, horseshoes and stirrups.
- **Waiting for the owner:**
  - Carousel slides 1 and 2: the copy describes a "Cavalry Saddle … fur-lined seat · canvas & hide" and "STAINLESS STEEL" irons; the
    studio saddle is a plain English leather saddle and the irons read as brass. Change the copy or keep the old pictures?
  - The studio helmet (`public/images/equipment/studio-helmet.webp`) is shipped but has no slot yet.
  - Shoorveer's portrait shows a narrow stripe rather than a full blaze.
  - "Portraits of the breed" cards IV–VI and the stallion spotlight reel still use the earlier stills (owner's open decision).
- Checks: typecheck, lint (touched files), `npm test`, `npm run build`; production server at 1440×900 and 390×844 for /fleet
  (rows, a studbook page by keyboard, Escape returns focus, frame III), /legend (all five scenes), /safety, /cadets, /science and
  /equipment (slide 4 selected): every new image loads (200), nav clear.

## Session 30 Nov 2026 · Pending images mapped; Gemini still pipeline; academy-day stills self-hosted

- **Map.** Every pending or failed image item from the parallel sessions and the client PDFs, de-duplicated, is a job in
  `scripts/gemini-jobs.json` (31 stills): 12 studbook portraits + the gloved-hand frame III (Ch14), Desert Ancestry keyframes
  01/03/04/05 (Lineage directive; scene 02 stays the coded map), /science cadet frames I–V and the /equipment studio set + tack fit
  (Saddle & Audit directives, prompts recovered from session 3's `docs/IMAGE_PROMPTS_2026-11-30.md`), the /safety saddle-room
  still (Ch10), an ears-only edit of the /cadets title portrait (hooked ears to lyre), and the India / World poster montages.
  Owner's verbatim prompts are kept where they exist; cadets wear the navy bandhgala (the owner's uniform since 14 Nov).
- **Generator.** `scripts/gemini-image.mjs` (no new dependencies): Nano Banana 2 (`gemini-3.1-flash-image`, 2K) by default,
  house suffix from Blueprint Part 8, reference images for uniform and ears, masters in git-ignored `output/gemini/`, never pays
  twice for a job, hard cap on calls, cost ledger, writes WebP q82 ≤ 2048 px + AVIF. Images only: no video model is called.
- **Blocked: the Gemini key has no image quota.** Every image model answers 429 "limit: 0" (free tier). Billing must be enabled
  on the key's Google Cloud project; then `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node
  scripts/gemini-image.mjs` runs the batch (est. $3.13 for one pass). Nothing was charged.
- **Done without generation (G13):** the four academy-day stills (`dayTack`, `dayWalk`, `dayBrief`, `dayGroom`) were the last
  CDN-only keys; their masters were downloaded and shipped as `public/media/day-*.webp` + `.avif` (1529×2048). The interim
  resizer helper is gone and `tests/media.test.mjs` now fails if any key is CDN-only.
- **Not image generation (left to the owner):** the /about illustrated film's lettering (video), commissioned documentary
  photography (/safety curtain, Kala and Nukra portraits), the clean-ear uniform photo the Act II directive says the owner
  supplies, /fleet cards IV–VI, BnF/IWM licences.
- **OpenRouter as the alternative provider:** `--provider openrouter` sends the same jobs through OpenRouter (Gemini names gain
  `google/`; `--model` overrides, e.g. `bytedance-seed/seedream-5-5` at $0.008 a still for the studio still-lifes). The ledger
  records OpenRouter's real charge. The owner's key works (spending cap $5, $0 used), but the account has no purchased credit
  and OpenRouter requires a $1.00 balance before any image output, so it is blocked too. Nothing was charged.
- Checks: typecheck, `npm test` 407/407, media manifest regenerated.

## Session 29 Nov 2026 · Specimen Plate 02: zoom blur and dullness (PDF page 1), on the owner's 1080p clip

- **Cause:** the plate played a 720p clip, and the earlier `stallion-plate-2911*` was only a 2× re-scale; no AI upscaler had credits. At the 1.5× zoom each source pixel was stretched about 2.7× on a 1440 px screen.
- **New film:** the owner sent the real 1080p upscale (`Black_horse_loop_animation_3c64a204_1080p`, 1920×1080, 24 fps, 10 s). It is the same horse and the same motion, framed about 7% tighter and shifted (measured by image alignment).
- **`stallion-plate-hd*`:**
  - cropped to x 96–1692 (1596×1080, the same 1.478 proportions), which also drops the generator's sparkle mark at x 1704–1775, y 864–935
  - the pale oval on the near foreleg (the "white speck") patched with `delogo` at x 759, y 733, 28×34; it was tracked across all 240 frames and drifts by only 6 px
  - the rear and flank scanned at full size: clean
  - a light grade (contrast 1.05, gamma 0.96, saturation 1.03, a touch warmer): the raw clip's shadows read cool and grey; the coat is now deep obsidian with warm highlights
  - CRF 21, no sound, hard-cut loop (first and last frames match)
  - files: desktop 2.97 MB, phone 1064×720 at 0.62 MB, poster WebP
- **At the 1.5× cap** a 1440 px screen now stretches each film pixel about 1.2× (it was 2.7×). Fix 2 (GPU pan, 1.5× cap) was already in place.
- **Hotspots re-measured:**
  - ears 28/5.5
  - neck 39/25
  - chest 37/46
  - saddle 56.4/33.5
  - flank 67.5/50
  - hindquarters 75/36
  - hoof 43/94.5
- `stallion-plate-2911*` removed. The /legend film poster (PR #27) now uses the HD poster.
- **Checked:**
  - typecheck and lint (one warning, from main's `schools.ts`); 387 unit tests; clean build with 0 board terms in `.next/static`; 23 e2e checks
  - all 7 points zoomed on home and /anatomy at 1440 and 390: on the anatomy, left of the card, no page overflow
  - 2×-density screenshots of the flank and hindquarters zoom: sharp coat, no speck

## Session 29 Nov 2026 · Review before merge: the board terms were in public JavaScript

- **Problem.** The review found the brief's slab table in 6 public JS chunks, including those for `/schools`, `/contact`, `/parents`, `/fleet` and the locked pages.
  - Cause: client components imported `lib/content/schools.ts` (which held `boardBrief`) and `lib/content/mou.ts` (which held the commercial clauses).
  - The HTML-only e2e check missed it.
- **Fix: the terms now live in `lib/content/board-terms.ts`, imported only by server files.**
  - The brief passes the calculator its numbers as props.
  - The MOU page hands `MouGenerator` the clauses as a prop, only inside a board session.
  - The PDF action reads the clauses on the server.
- **Guards:**
  - `tests/board-brief.test.mjs`: no client file imports board-terms, and the phrases appear nowhere else in source.
  - New e2e check: HTML, RSC payload, every linked script and all of `.next/static` are free of the terms. Result: 38 scripts and 117 static files clean; before the fix, 6 chunks had them.
- **Also fixed:**
  - The brief's MoU request asks for "School and city"; with a shared code it otherwise always said "School Board".
  - The `capex` answer no longer mirrors "OpEx & fleet".
  - Account age bands restored, so saved profiles stay valid.
  - The calculator's 75|76 tick sits at its real position.
  - Plate arrow keys ignore modifier keys and form fields.
  - The app tablist drops its fixed orientation, and its panel is focusable.
  - Reel 13 blurb updated. School forms fall back to boards@.
- **Checked:** typecheck, lint (16 warnings, all in untouched files), 381 unit tests, a clean build, 23 e2e checks, and the production-server browser sweep (plate, terminal, brief locked and unlocked, MOU, /app, menus, reduced motion).
- **Merged main (PR #28, the 18-chapter navigation).** Three conflicts resolved:
  - `anatomy.ts` and `NodePanel.tsx` keep the founder's seven-point script with no evidence line. Main's "~180°" breed-standard wording and its "Three lessons" strip stay.
  - `site.ts` takes main's chapter model and footer.
  - /app is no longer reel 25: it joins **Chapter 14 · The Guardian** (Act III), beside /parents and /command. Its mark reads "Chapter 14: The Guardian". The footer lists chapters, so /app is reached through the menus.
- **Re-checked after the merge:** 386 unit tests, a clean build with 0 terms in `.next/static`, 23 e2e checks, and the browser sweep including the phone menu.

## Session 29 Nov 2026 · Founder's two launch directives

- **Specimen Plate 02** ("3D Model Fixes & Conformation Study"):
  - Seven points head to tail with the directive's exact copy. New: chest & shoulder at 38/45, hocks & hindquarters at 72/37. The reins point is gone, and so is the ears citation.
  - Home and /anatomy share one plate. /anatomy now reads "Seven points, seven lessons."
  - The film is `stallion-plate-2911*`: the same crop at 2× (lanczos plus a light unsharp, contrast +6%, gamma 0.97).
    - The Higgsfield AI upscale was not possible: the account had 0.25 credits.
    - No white speck exists in the new clip; the speck was in the old brown-horse film.
  - Zoom is capped at 1.5× and uses translate3d. While the camera moves, only the chosen pin shows its label.
  - From lg up, the chosen point is aimed left of the card, and pins that fall under the card are hidden.
  - Quick-jump bar: Prev, n/7 pills, Next, and the arrow keys. The plate grid column no longer widens the page on a phone.
- **Terminal and facts** (owner: the brief's facts are correct):
  - ₹12,500 + GST tuition (₹14,750 a month; ₹20,650 for the first month with the kit).
  - The mandatory Cadet Welcome Kit (₹5,000 + GST).
  - Ages 6–17, also in the account age bands.
  - The home desk shows 7 base questions plus the founder's 10, with an "All 17 questions" toggle.
  - The Passport answer uses the 13 pillars. Q10 uses partners@ and contact@.
  - **To confirm:** the "Inaugural Assembly Showcase" answer was written from the brief's one-line mention.
- **School Board & Partnership Brief** (`/schools/access`):
  - Locked: the board access code form and "Request Board Access Code" (lead gate `board_access`).
  - Unlocked: the slab table, host vs BSAH obligations, the Yield Calculator (Slab I up to 75, Slab II from 76, on ₹12,500 net tuition), the plan and the MoU request.
  - One shared code via `TRUSTEE_INVITATIONS_JSON`. Sessions last 30 days on path `/schools`. `/schools/mou` and its PDF action need the session too.
  - The percentages are removed from all public copy. The public simulator and `public/schools-citadel.html` are deleted.
  - **To do on Vercel:** set `TRUSTEE_SESSION_SECRET` (32+ chars) and `TRUSTEE_INVITATIONS_JSON` = `[{"id":"board","institution":"School Board","codeHash":"<sha256 of the code>","expiresAt":"2027-12-31T00:00:00Z"}]`. The code must be 16+ characters.
  - **Still public:** the hub tiers' indicative build costs on /schools (campus configurator). Owner to decide whether those count as commercial terms.
- **The Sovereign App** (`/app`, reel 25, Act III):
  - Title card, three audience pillars, and an angled phone with gold rim and three tabs that cross-fade a SAMPLE screen.
  - A home highlight sits after the Doors. /app is listed in the For Parents menu, the footer, the Reels index and the sitemap.
- **Checked:**
  - typecheck and lint (16 warnings, all in untouched files); 378 unit tests (new `tests/board-brief.test.mjs`); build.
  - 22 e2e checks, including the new board-brief check with a per-run test code.
  - Playwright at 1440 and 390: plate pins and card placement, terminal toggle, brief locked and unlocked plus the calculator at 75/76, /app tabs by keyboard, menus, no sideways scroll.
  - Reduced motion: plate stays at scale 1, phone not tilted.

## Session 28 Nov 2026 · Intro starts on The Lineage; plate film loops on a hard cut

- Owner: the 10 s black-horse preface hid the intro. Removed: `IntroFilm` is one video again (The Lineage from its first frame);
  `openingHorse`, its CSS and `public/video/intro-horse*` are gone. Unit test and e2e check rewritten ("The Lineage plays at once").
- Owner: the plate film's cross-fade every ~10 s read as a loop. Re-encoded from the owner's clip with no cross-fade: the whole 10 s,
  same crop (so hotspots are unchanged), and the loop is a straight cut back to frame 1 (first and last frames are almost the same pose).
  New names `stallion-plate-2811*` (no cache can serve the faded cut).
- Checked: typecheck, lint, 374 tests, build, 21 e2e checks; `/?intro` plays `the-lineage-2611*` at once at 1440 and 390; /anatomy plays
  `stallion-plate-2811*`.

## Session 28 Nov 2026 · New film names so the live site cannot show the old horse

- Owner saw the old brown horse on Specimen plate 02 (home Instrument, /anatomy) after PR #24 merged. The new stallion clip had replaced
  the old file under the SAME name, and `/video/*` is cached for a day (plus a week stale-while-revalidate), so browsers and the CDN kept
  the old copy. Renamed `stallion-loop*` → `stallion-plate-2611*` and `the-lineage*` → `the-lineage-2611*` (the intro and /film), with
  references, `video/scripts/finish.sh` and the media manifest updated. Rule: when a film or image is replaced, give it a new name.
- Checked: typecheck, lint, 374 tests, build, 21 e2e checks; /anatomy plate at 1440 and 390 plays `stallion-plate-2611*` with the six markers
  on the stallion; `/?intro` plays the black-horse film, then The Lineage.

## Session 10 Nov 2026 · Living motion on the four history pages

- `/history/india`, `/history/world`, `/story/rani-lakshmibai` and `/story/alexander-bucephalus` now move as you scroll. The code is in `components/history-scroll/HistoryScrollRoot.tsx`, with settings in `lib/content/history/motion.ts`.
- Camera: background plates push in and drift, and foregrounds counter-drift. Amplitudes are set per page (`WORLDS`).
- Characters: each subject cutout has a gait from `SUBJECT_MOTION` (gallop, canter, walk, rear or still) and a direction. Riders cross the scene with the scroll, and the gait loop speeds up with scroll speed.
- Atmosphere (`components/history-scroll/Atmosphere.tsx`): one canvas per scene, drawn only while on screen. Dust over India, wind and cloud shadow on the steppe, embers and smoke at Jhansi, haze for Alexander, and hoof dust for galloping riders.
- No new images or dependencies. Reduced motion and reading mode turn all of it off. Checked: lint, typecheck, build, Playwright at 1440 and 390, reduced motion, and no horizontal overflow.

## Session 10 Nov 2026 · Puppet rigs: every character on the four history pages moves

- 26 painted cutouts now have 2D skeletal rigs (`lib/content/history/rigs.ts`): horses with four two-bone legs, neck, head and tail; people with torso, head and two-bone arms and legs; riders attached to their horses; cloth regions that ripple. The statues AL08 and JH08 stay still on purpose; WO05 has no art yet.
- Engine in `components/history-scroll/puppet/`: `build.ts` (bones and soft skin weights on a 96×72 mesh, nearest-region claims so crossing legs do not smear), `motion.ts` (gallop four-beat, canter three-beat, walk lateral sequence, elephant walk, idle with weight shift, ear and tail flicks, rearing, lying breath; riders counter the horse's pitch; standing, walking, working and seated people), `gl.ts` (one shared WebGL2 context for the page, skinning in the vertex shader), `Puppet.tsx` (one 30 fps clock, only on-screen puppets draw, quickens slightly with scroll speed).
- Hoof contacts dispatch `hs-hoof` events; `Atmosphere.tsx` puts dust exactly there and adds a slow drifting light patch. Foreground strips sway in the wind, rooted at the bottom.
- The old whole-image GSAP bob is gone; scroll travel is halved. Reduced motion, reading mode or no WebGL: the original still paintings.
- `/dev/rigs` (unlinked) shows every rig live with its bones, for adjusting joint marks.
- Limits: limbs bend from the painted pose (a puppet stride, not redrawn frames); no blinking (painted eyes have no lids); figures painted into the background plates do not move.

## Session 10 Nov 2026 · Menu order, /ride removed

- The experimental `/ride` page and its `components/runway` engine were removed at the owner's request.
- Motion Lab moved to the bottom of Act II as item 12, so the menu reads 01–23: Act I 01–04, Act II 05–12, Act III 13–23. Page marks and end cards were renumbered to match; `TOTAL_REELS` counts the reels and Motion Lab together, and `nextReel` hands off by position in the reel list.

## Session 10 Nov 2026 · Last two images and six new scenes

- WO05-S (the steppe archer, now rigged) and JH06-B (Jhansi at night) are generated and accepted, so no scene shows a placeholder.
- India and the world page grew from seven to ten scenes each, with 13 new images (about 0.5 credit for a character and 1 for a background): India adds the Mughal stables (IN08), Skinner's Horse (IN10) and the Pushkar fair (IN09); the world page adds the heavenly horses of Ferghana (WO08), the riding hall in Vienna (WO09, with its own foreground strip) and the Plains nations (WO10). Each has copy, sources and a caveat, a puppet rig, and the sides now alternate down the page.
- Cleaning note: IN09-S came with a painted white halo; it was removed by filling inward from the edge through light pixels.
- Not done: a sideways (horizontal) scroll experience. The new scenes extend the existing vertical scroll.

## Session 10 Nov 2026 · Fixed painted stage on all four history pages

- Implements `docs/history-scrolls` addendum "fixed painted stage": every story on India, World, Lakshmibai and Alexander is a 100svh sticky stage inside a 160svh section (`.hs-stage` + `.hs-run`, `--hs-run: 60svh`), released when its own section ends. The anthologies now use the same structure the personal pages already had; nothing is pinned for longer than its own story.
- Layer speeds (`HistoryScrollRoot.tsx`, one scoped `gsap.matchMedia()` reverted on unmount): background slowest, foreground band strongest (it carries the eye over the join, the next scene starts 7svh beneath it), a faint soft-light sun-and-sky wash over the background plate only, and a restrained entrance for the character. The old sideways drift of the characters is removed; their own movement is the puppet rig. Phones get a gentler version, with the art in flow above the text.
- The supplied SVG/GSAP reference files (`references/parallax-scroll/`) were not in the repo, so this follows the written description only.
- Verified at 1440×900 and 390×844: each stage holds at the top of the viewport through its runway, forward and reverse scroll match, anchors land 128px below the top, browser back restores the scroll position, reduced motion has no pinning, scrub, puppets or weather, and a missing image shows its labelled placeholder with the layout intact.

## Session 12 Nov 2026 · Reel 23 is now the Alexander & Bucephalus exhibition

- `/story/alexander-bucephalus` (reel 23) is now twelve "rooms", each one of the owner's mosaic GIFs hung on the ivory wall beside a museum wall card (numeral, place and date, title, one or two sentences, an optional qualification, source). Copy is in `lib/content/history/alexander-exhibition.ts`, with the GIF selection (19 supplied, 12 used, the exclusions named) at the top; component in `components/sections/story/AlexanderExhibition.tsx`.
- GIFs became looping MP4s that keep each GIF's own frame timings: 1104 px (`public/video/alexander/<slug>.mp4`, about 1.5 MB each) and native 552 px for phones (`<slug>-sm.mp4`, about 0.55 MB), with first-frame posters in `public/images/alexander/`. A film's source is set only as its room comes near and plays only on screen.
- Nothing on the pictures: no shade, fade or zoom. GSAP (driven by the site's Lenis scroll) unveils each plate once with a clip curtain and raises the wall-card lines out of masks; layouts alternate left, right, full-width band, a quiet small plate (XI) and a centred coda (XII). Room rail: numerals at the right edge on desktop, a current-room bar with previous and next on phones and tablets. Reduced motion: first-frame stills, no curtains, no rising text.
- At the owner's request it replaced the eight-scene puppet-rig scroll story on the same URL (the reel-list blurb now says twelve mosaic rooms). That story's content stays in `lib/content/history/alexander.ts`, still used by `/dev/rigs`, the history scripts and the related links; its AL rigs are no longer shown on a public page.

## Session 12 Nov 2026 · Pratap & Chetak moves to the Rani Lakshmibai format

- `/story/pratap-chetak` now renders `PersonalStoryPage` like `/story/rani-lakshmibai`: eight painted scenes in six chapters (`lib/content/history/pratap-chetak.ts`), each with the ivory reading card, qualification, sources and skip links, then the afterword and related links. Copy is sourced (Abul Fazl, Badauni, Tod, Shyamaldas, G. N. Sharma) and the Chetak episodes are marked as legend (Blueprint Part 9).
- Plates PR01–PR08-B (`public/images/history/pratap/`) were composited from the story's own painted bands and scenery, and the foreground strip from its shrub band; the subjects reuse the story's hero cutouts. All 24 entries are in `docs/history-scrolls/ASSET_LEDGER.json`. World profile `pratap` (dust) in `motion.ts`.
- Puppets: rigs in `lib/content/history/pratap-rigs.ts`, mapped to PR01, 02, 04–08 in `rigs.ts`; PR03 (the duel) stays still because two horses and riders are knotted together.
- The old sticky-world story (`components/sections/pratap-story/`, `lib/content/pratap.ts`) is no longer routed; it is kept, unchanged, in case the owner wants it back.

## Notes for the next session

- Run `npm install` on the Mac if dependencies changed (none were added this session).
- Images in the cloud build sandbox render as graded gradients (the CDN is blocked there); judge final visuals on the Mac after fetching media.

## Session 11 Oct 2026 (later) · Imagery, pricing, hubs, haptics, backend foundation
- Legend reel no longer uses mythological/banner-risk imagery (legendOcean/legendExodus removed from media.ts and fetch-media.sh); uses legendBlack and bgFort.
- Single pricing source: `lib/content/pricing.ts` (core, elite, kit, GST); used by academy, parents, gates, schools, command.
- Hubs carry a lifecycle `status` (all three are `prospect`); hub pages show status and mark timings as proposed samples.
- Compare slider: optional haptics toggle (off by default, hidden under reduced motion or without vibration support).
- Backend foundation (NOT applied anywhere, no Supabase project): `supabase/migrations/*` (schema, RLS, rank/passport/lead functions, seed of 13 pillars, 6 zones, 3 prospect hubs) and `supabase/tests/run.sh` (throwaway Postgres 16; 101 checks passed on 11 Oct 2026). Open decisions: `docs/reference/backend-open-decisions.md`.
- Still unverified: `next build` (no SWC binary in the Mac VM), screenshots at 390/1440, reduced-motion and keyboard-focus review.

## Session 11 Oct 2026 (neutrality pass 2)
- Regenerated legendCavalry, legendChetak, legendBahadur with Higgsfield (nano_banana_pro request; banner-free, no elephants, no miniatures). NOT yet visually reviewed by me (CDN blocked in my sandbox) — please check them in the Higgsfield gallery before launch; fetch-media.sh and media.ts point at the new files.
- Removed Kannauj, Rathore-conquest, Haldighati/Pratap, Mughal and Agra Fort framing from Legend, home story strip and the journal post; replaced with Marwar-horsemen / ballad-tradition wording (Directive §2–3). Route map labels now "River plains · The Thar · Marwar".
- Still open: three-dimensional stallion (asset to come), named Hyderabad schools (HPS, Oakridge, DPS, Gitanjali) kept as codenames until written partner consent exists, Crucible Variant A/B choice, audio cue assets.

## Session 11 Oct 2026 (audio engine)
- Added opt-in sound engine: `lib/audio/engine.ts`, `components/site/SoundToggle.tsx` (nav, default OFF, remembered when storage allows), `components/film/BreathCue.tsx` (Reel 01, Reel 04, Act III divider), keystroke sound in the Command Terminal. Missing files fail silently.
- Audio files are NOT present (Higgsfield cannot generate music or sound effects). Needed: bsah_ambient_432hz_drone.mp3, bsah_stallion_breath.wav, bsah_keystroke.wav in public/audio; licence to be confirmed (see public/audio/README.md).
- Directive Doc 04 terminal answers NOT adopted verbatim: "25–30% returned", "14,800 hours, zero major injuries", "₹10 Lakh insurance per cadet", "fully sanctioned by STPCI / cryptographically logged" have no evidence on file (claims ledger). Terminal shows "being confirmed" until evidence and owners are supplied.
- Pan-India benchmark copy keeps heritage schools unnamed (Directive names HPS, Doon, Mayo; naming real institutions needs their consent).
- [x] **Session 11 Oct 2026 (evening) · QA, palette, images, admissions, audit log.** Unmerged branches, one per task:
  - `claude/pr-1-sound-engine`: opt-in sound engine (default off; the three audio files are owner-supplied, see `public/audio/README.md`). Carries all earlier directive work.
  - `claude/pr-2-qa-fixes-images-palette`: full build + 390/1440 screenshots, keyboard focus and reduced-motion audit (`docs/qa/`); fixes; the three regenerated legend images; Marwari Studbook palette tokens.
  - `claude/pr-3-admissions`: placeholder `/admissions` page from existing content, flagged draft.
  - `claude/pr-4-audit-log-migration`: `20261011000400_audit_log_coverage.sql` + tests (120 checks pass on disposable Postgres 16).
  - Blocked on owner: GitHub push credentials, sound files, 3D stallion GLB, client answers, claim evidence (25-30% share, ticker numbers marked sample).
- [x] **Strict palette pass (11 Oct 2026, `claude/pr-5-strict-palette`).** Removed the cursor-following gold lamp and gold dust (`Atmosphere`, `GoldDust` deleted), Hero dust-wall screen layer, fleet radial glow, glow shadows and sepia/hue grades. Tokens in `app/globals.css` now resolve to the six studbook colours (#0F0E0D, #2A1D15, #593822, #FFFFFF, #D9D5CD, #8C8882); old names kept as aliases. Parchment documents are flat Ceremonial White. Lint, typecheck and build pass; 20 routes x 2 viewports scanned for warm-hue pixels.
- [x] **Session 12 Oct 2026 · Warm equestrian palette (visual refinement only).** Branch `claude/warm-equestrian-palette`. No routes, copy, data, forms or logic changed.
  - Replaced the black-dominant theme with a light, warm editorial identity: ~70% ivory/parchment/chestnut/caramel/leather (reference 2) and ~30% charcoal + antique gold (reference 1). Blueprint 3.1 and `CLAUDE.md` updated with the new token table.
  - `app/globals.css`: role tokens (night, umber, ember, bone, sand, dust, brass, gold, line, blood, frost, parchment) now carry light values; new `.tone-dark` / `.tone-light` scopes swap them, so any section becomes a dark scene with one class. Fixed brand colours added (ivory, parch, offwhite, sandline, chestnut, caramel, leather, charcoal, antique). `shade-*` gradients, `cinematic-vignette`, photo grades (`--grade-*`, used by `FilmImage`), plate/parchment shadows and the crest tint all follow the scope. New `surface-leather` (reference 1 texture) and `surface-paper`. Grain is now a fine brown paper grain; site vignette is a faint leather edge.
  - Deliberate dark scenes: home hero film (fades into ivory), both intermissions, Seal verifier, finale, every end card, footer, menu, loader, command terminal, specimen plate, passport, CCTV wall, fixtures board, phones, journal next-story card, Matrix HUD when active.
  - ~60 hard-coded copper/sand/dust/white colours in SVG diagrams moved to tokens (`var(--color-…)` / `color-mix`), so diagrams read on both tones. Seal metal, QR, passport cover, parents rail and contact gates re-coloured to antique gold / leather.
  - Contrast: every text token pair checked ≥ 4.5:1 on canvas, surface and raised panel in both tones.
  - Verified: lint, typecheck, build pass. Every route screenshotted at 1440 and 390, plus reduced motion, menu, loader, solid nav and keyboard focus. Caveat: the Higgsfield CDN and hero mp4s were unreachable from the review sandbox, so photographs were checked against stand-in frames from the hero poster; re-check with real media.

- [x] **Session 23 Oct 2026 · Completion Master Directive.** Lint 0 errors; Next.js 16.4.2 security patch; consent,
  attribution, idempotency and rate limits on every enquiry; server-side `/verify` with real statuses; CSP and security
  headers; error boundaries; 3D failure resilience; sitemap/robots; payment core (not connected); website-intake
  migration (tested, not applied); CI workflow; 29 unit + 147 SQL + 12 E2E checks passing. Details and blockers:
  `docs/IMPLEMENTATION_PROGRESS.md` (now the canonical progress file).

- [x] **Session 23–24 Oct 2026 · Mobile performance pass** (branch `perf/mobile-lighthouse`). Results, visible changes
  and open options: `docs/PERF_NOTES.md`; summary in `docs/IMPLEMENTATION_PROGRESS.md`.

## Session 24 Oct 2026 · Effects integration (React Bits / 21st.dev pieces, on-brand)
Branch `session/2026-10-24-fx-integration`. New shared primitives in `components/motion/fx/` (all TS, tokens only, reduced-motion safe, no new dependencies — gsap/motion/three were already installed):
- `FilmNoise` (React Bits Noise) — home act cards + Legend ch. VIII (1950s) as worn archive film.
- `EmberTrail` + `glow-cursor-gl.ts` (React Bits GlowCursor) — mouse-only ember trail on the dark home act cards.
- `BrassBorder` (React Bits StarBorder) — travelling point of light on the home finale's primary CTA; finale pills/glass/hex replaced with square tokenised buttons.
- `SealRing` (React Bits CircularText) — turning seal legend around the crest in the footer (decorative).
- `VelocityMarquee` (React Bits ScrollVelocity) — virtues marquee inside the new peg run.
- `MorphGallery` (21st.dev Morph Gallery, controlled) — noise dissolve between peg-run stages; cross-fade fallback.
- `MaskedWord` (React Bits MaskedHeading) — "REVIVAL" cut out of the herd photograph, Legend ch. IX.
- `ExpandingFrame` (React Bits ScrollExpand) — Schools §2b "Room to ride".
- `AsciiRipple` (own build in place of React Bits Pro ASCII Ripple; no licence) — Why §1b.
- `CurtainChapters` (GSAP "Animated Sections", scroll-driven, no wheel hijack) — Parents §1b morning session (times SAMPLE).
- `DepthRibbon` (own CSS-3D build in place of React Bits Pro Depth Ribbon) — About §2a.
- Tournaments §3: `PegRun` replaces the static course diagram (adapted from the uploaded "Art of the Peg" prototype; its unsourced "18 ms window" dropped).
- Anatomy §1b: `DualBody` 3D rider+horse section ported from the uploaded "One conversation. Two bodies." prototype to three r186 (no CDN, report modals/GLB upload/audio removed).
- Not adopted: Spline (off-brand demo scene, new deps), framer-motion (motion already installed), React Bits Pro registry, the Apple image-sequence demo (`HorseSequence` already covers it).
- 8 new Higgsfield stills (Blueprint 8.3), CDN-only until `sh scripts/fetch-media.sh` is run on the Mac (now also writes WebP); then switch `cdnOnly` → `m` in media.ts and commit the WebPs.
- Blueprint Part 4: S63–S69 added. Verified in the cloud sandbox: lint (0 errors), typecheck, `next build`; 390/1440 + reduced-motion screenshots of every touched section; keyboard focus on peg tabs and finale CTAs. Unit tests pass except the media test, which fails only in the sandbox because `public/images/*` were not copied there. Photos rendered as gradients in the sandbox (CDN blocked); judge the real stills on the Mac.

- [x] **Session 24 Oct 2026 · Effects review** (same branch, on top of the effects commit). Independent code review +
  browser audit of every new section (320–1920 px, reduced motion, keyboard). Fixed: unreadable finale e-mails; copy
  hidden from screen readers in the expanding frame and the curtain day; SAMPLE on every curtain-day time (now on the
  published 06:15 Dawn Patrol); ember trail and peg-run gallery no longer do WebGL work while offscreen or idle (and
  release their contexts); marquee pauses offscreen; lazy masked-word still; reduced-motion gaps in the brass border and
  ember trail; tab-panel focus and play-button semantics; three anatomy notes corrected; grain, brass border, ASCII
  panel and expanding frame set up only near the viewport (effects now cost nothing measurable in mobile Lighthouse).
  Verified: lint 0 errors, typecheck, 79/79 unit tests, build, 18/18 browser smoke. Details:
  `docs/IMPLEMENTATION_PROGRESS.md` (F17).
- [x] **Session 24 Oct 2026 · Rigged Marwari stallion (Blender) for the hero and the anatomy plate.**
  Built from the owner-supplied Tripo sculpt in Blender 5.2, headless: welded, decimated, coat repainted Kala black,
  42-bone rig weighted via a voxel proxy, head straightened, eight clips (Idle_Breathing, Head_Turn, Ear_Rotate, Blink,
  Weight_Shift, Walk, Trot, Tail_Sway; legs by planar IK, hooves planted). Exports: `marwari-hero.glb` (77k tris, 619 KB)
  and `marwari-anatomy.glb` (214k tris, 1.07 MB), Draco + WebP. `StallionStage` rewritten on three.js (gaze, tilt with
  permission, touch drag, breathing, time-of-day light, dolly to `/cadets#passport`, reduced-motion still, poster
  fallback); old `stallion-gl.ts` removed; shown only at `/?stallion=preview` until approved. `Anatomy3DHorse`: new model,
  five bone-anchored hotspots with region glow, camera focus, keyboard-focusable markers, Stand/Walk/Trot; 2D plate kept.
  Verified: typecheck, build, touched files lint-clean (47 lint errors are all in untracked `public/anatomy/vendor`),
  390/1440 screenshots, reduced motion. Open: Tripo licence plan to confirm; not photorealistic (see report).
  Report: `docs/reference/3d/marwari/README.md`.
- [x] **Session 24 Oct 2026 (later) · Marwari 3D production pass** (branch `feature/marwari-3d-production`, rollback tag
  `checkpoint/pre-marwari-production`). Hybrid retopology (Quadriflow quad body; ears as detail pieces; tail and mane as
  hair cards), Cycles bakes (2048 colour/normal/ORM), 46-bone rig with mane bones, eye domes, ten clips (adds
  Attention_Response, Mane_Sway), hero 1.03 MB / mobile 0.65 MB / anatomy 1.2 MB. Hero: layered gaze over clips, mobile
  model, dynamic resolution, attention on pointer entry; plate: hotspot labels per brief, Full Screen, ears → attention,
  hooves → walk. Fixed a route-cache bug (stale dolly state on return from /cadets). Verified: 79/79 tests, typecheck,
  lint 0 errors, build, axe (hero clean), keyboard, reduced motion, no-WebGL, denied motion permission (stubbed),
  7-cycle mount test. Not done: hand retopo of head/ears, KTX2, Safari/real devices, Lighthouse.
  Report: `docs/MARWARI_3D_PRODUCTION_REPORT.md`.
- [x] **Session 25 Oct 2026 · Marwari realism, physics and cinematic world** (branch `feature/marwari-film-world`, behind
  `/?stallion=preview`). The approved horse is untouched; added a gait library authored in Blender from stride data
  (Walk, Trot, Canter L/R, Gallop L/R, Sprint L/R, Stop, Alert), a speed-driven locomotion controller with hoof-contact
  sensing, terrain following with look-ahead and a penetration correction, spring-damper tail and mane, three procedural
  places (Rajasthan desert, Marwar village street, the academy: illustrative, labelled so), three story chapters in the
  home hero with veil transitions, chapter navigation and skip, adaptive quality and a phone geometry LOD, camera
  avoidance, synthesized hoofbeats on the site sound toggle, coat/eye/hoof/muzzle materials. Measured: 60 fps desktop
  and phone profile on an M2, GPU 5-11 ms desktop and 4-5 ms phone profile; foot slip about 14 % of ground speed (RMS)
  inside the stance window, hoof sink under 3.3 cm before correction. Verified: typecheck, build, lint 0 errors in changed
  code, 84/84 tests, axe 0 violations, keyboard, reduced motion, no-WebGL, 390/1440 captures. Not done: nostril flare,
  normal micro-bump, foot-lock IK, real phone / Safari / Firefox, listening test of the hoofbeats.
  Report: `docs/MARWARI_FILM_WORLD_REPORT.md`.
- [x] **Session 25 Oct 2026 (later) · Runtime foot-lock** (branch `feature/marwari-film-world`, commit `8d27874` and the
  reach fix after it). Hooves anchored at ground contact and held through stance; gait landings now match stance speed
  (`RETRACT` 1.0). Ground slip with the lock on 4–9 % of speed at trot, canter, gallop and sprint (off: 11–12 %); walk
  is unstable (4 % in one run, 28–31 % in two) because the front-left late stance is out of reach. Sprint and some gallop
  stances never touch the ground in their authored stance. Needs gait re-authoring; see report §3b.
- [x] **Session 25 Oct 2026 (latest) · Gait re-authoring** (`tools/blender/03_animation/stage11_gaits.py`). The reach
  offset per gait is now searched (`auto_bias`) instead of hand-set, and the walk is a shorter, quicker stride (1.152 m at
  1.25 Hz, was 1.44 m at 1.04 Hz; same 1.44 m/s) because the rig cannot reach the old one. Hero, mobile and anatomy GLBs,
  `marwari-gaits.json` and the hero source .blend re-exported. Browser, lock on / off, ground slip: walk 3–4 % (one run in
  three at 18 %) / 14 %, trot 3–4 / 10–11, canter 5–6 / 12, gallop 7–8 / 11, sprint 9 / 12. Walk front-left no longer
  released (all stances held). Mid-stance hover over 2 cm: sprint front 20 → 11 % of frames, sprint hind 37 → 28 %, gallop
  front 21 → 10 %. Still open: 3–5 sprint and 0–4 gallop stances per run never touch the ground; trot to sprint strides
  still beyond the rig's reach; the new walk should be looked at by eye; no phone or clean performance re-measure. A
  sole pre-compensation variant (`GAIT_PRECOMP=1`) was tried and rejected. Lint, typecheck and 84/84 tests pass;
  two lint warnings fixed in `scenery/campus.ts`. See report §3b.
- [x] **Session 25 Oct 2026 (latest) · Stances that never touched the ground** (`footlock.ts`, `locomotion.ts`; no new
  assets). The misses were mostly terrain and bank, not gait data: with the lock off, 0 of 124 gallop and 136 sprint stances
  missed on straight desert but 52 of 125 and 69 of 137 missed in the campus turn (body rolled 17°), and the sideways-only lock
  could not move a hoof vertically. The lock now seats a held hoof on the surface under it (sole on the terrain), never lets a
  toe into the surface, and anchors as soon as the stance begins. Misses: 0 at every gait on desert, village and campus. Mid-stance
  sole over 2 cm up: sprint 25 % → 1.7 % (desert), 50 % → 21 % (campus turn). Ground slip, lock on: walk 0.4, trot 2.3–2.7,
  canter 3.0–3.2, gallop 4.5, sprint 6.1–6.4 % (lock off 10–14 %). Open: banked turns still leave 21 % of campus sprint frames over
  2 cm and the lock lets go in about a third of their mid-stance frames; the walk's swing peaks at 10 m/s in the clip; no phone
  or build re-run; one frame looked at by eye. Lint 0 warnings, typecheck, 84/84 tests. See report §3c.
- [x] **Session 25 Oct 2026 (latest) · Walk swing speed** (`stage11_gaits.py`; hero, mobile, anatomy GLBs and
  `marwari-gaits.json` re-exported; hero and anatomy source .blend updated). The 3-4 m/s I quoted for a real walk is the
  *average* swing speed (stride 1.15 m / swing 0.36 s = 3.2 m/s); a smooth swing cannot peak below 1.5 x that, 4.8 m/s. The clip
  peaked at 10 m/s because the pastern and hoof unfolded into the landing; Walk now has `foldScale` 0.2 and lift 12 / 10 cm.
  Browser, walk swing: peak 10.0 -> 5.7 m/s, median 4.2 -> 3.9, toe height 35 -> 11 cm. Walk ground slip with the lock 0.6-0.9 %
  (0.4-0.5 before), 0 stances miss, hover 0. Other gaits' clips identical (their swing peaks 12.7 / 17 / 27 m/s, not changed).
  New generator switches: `GAIT_ONLY`, `GAIT_OVERRIDE`, `GAIT_DEBUG`. Not done: phone, build re-run, any by-eye review beyond one
  frame. See report §3d.
- [x] **Session 25 Oct 2026 (latest) · Trot and canter swings** (`stage11_gaits.py` `foldScale` 0.2 for Trot and Canter, lifts
  unchanged; hero, mobile, anatomy GLBs, `marwari-gaits.json` and both source .blends re-exported; walk, gallop, sprint clips
  identical). Browser swing peak: trot 12.8 -> 9.3 m/s (floor 8.1), canter 17 -> 12.0 (floor 10-11); toe height 55 -> 22 cm and
  74 -> 31 cm. Ground slip with the lock, desert: trot 2.6-3.5 %, canter 3.0-3.7 % (unchanged within run-to-run spread); 0 stances
  miss. Found: the seated lock shortens the sensed flight phase (trot 15 % in the clip, 10-11 % with the lock; canter 16 -> 14-16,
  sprint 37-39 -> 32-34); releasing the seating with the stance did not help and made the campus turn worse, so it was reverted.
  Gallop and sprint swings still peak at 25 and 29 m/s with toes 90 cm up (not touched). No phone or build re-run. See report §3e.
- [x] **Session 26 Oct 2026 · Banked turns** (`footlock.ts`, `locomotion.ts`; no new assets). The campus film does corner hard at
  trot and canter (yaw 1.47 rad/s at 3.4 m/s, roll 16°; 1.0 rad/s at 5.2 m/s), so this is on screen. Causes: the safety fade judged the
  first 30 ms of every stance (hoof still coming down), the shoulder/hip abduction limit (13°) ran out in hairpins, and the roll lifts
  the outside feet 4 cm. Fixes: residual not judged for the first 60 ms or on a push-up alone, give-up residual 2 -> 6 cm, abduction
  26° shoulder / 23° hip, body drops 0.15 m x sin(bank), seating ramp 15 ms. Campus path, committed -> now: canter corners unlocked
  52.6 -> 0 %, sole over 4 cm 7.6 -> 0 %, slip 5.2 -> 4.4 %; trot corners unlocked 48.8 -> 0 %, over 4 cm 9.4 -> 0 %, slip 5.6 -> 4.4 %, but
  23 % of trot-corner stances stay 2-3 cm up (45 of 196 never within 4 cm). Gallop and sprint in forced turns: unlocked 27-39 -> 0 %,
  right-turn gallop misses 16 -> 0. Straight runs unchanged. Open: right turns slip more than left (7.6 vs 4.7 % gallop; the rig's right
  hind rests 16 cm ahead of the left), trot-corner float, no phone or build re-run, one frame looked at. See report §3f.
- [x] **Session 26 Oct 2026 (later) · Left-right symmetry** (`stage11_gaits.py`; hero, mobile, anatomy GLBs, `marwari-gaits.json`,
  hero source .blend re-exported; all moving clips changed). Each limb pair's stance is centred on the mean of its two rest
  positions (`STANCE_FET`, `GAIT_SYM=0` for the old way) and one reach offset is searched for both sides (worse side first); per-leg
  reach error is now in the gaits json. Forced turns, ground slip before -> now: right-turn gallop 7.6 -> 4.1 %, sprint 9.8 -> 4.1 %
  (6.1 % at 60 fps, was 11.0); left 4.7 / 5.4 -> 5.6 / 4.8 %; straight desert trot 2.5-2.8 -> 0.8-1.1 %, canter 2.7-2.8 -> 2.0-2.1 %,
  sprint 6.3-6.5 -> 5.0-5.2 %; all stances held; campus trot corners 4.4 -> 3.0 %. Left-turn gallop hover rose (3.6 -> 7.0 % over
  2 cm). Not fixed: lateral foot asymmetry (left hind x +0.23, right -0.09; planar IK cannot move it), lead-dependent fore-pair
  difference. Anatomy page, phone and build not checked. See report §3g.
- [x] **Session 27 Oct 2026 · Hover in hard turns, and a correction** (`footlock.ts`, `locomotion.ts`; no new assets).
  **Correction to the "Banked turns" entry above:** the campus film does not corner hard. Director-run from the gate its worst yaw is
  0.61 rad/s (canter, roll 10.8°) and the trot never passes 0.11; the 1.0-1.5 rad/s corners came from QA runs started off the path.
  Changes: pastern limit 26° -> 40° (the pastern sat at its limit through every banked stance and a gallop hind's late stance) and
  maximum yaw rate 1.5 -> 1.1 rad/s (a 25°-abducted forefoot has a tenth less vertical reach). Forced circles, sole over 2 cm up:
  left gallop 7.0 -> 1.3 %, left sprint 4.4 -> 1.0 %, right canter 7.7 -> 0 %; trot hairpin 21-24 -> 5 % (misses 12 -> 0); straight runs
  and ladder unchanged; every stance held. **Found, not touched:** on the film's own beats the lock fails during gait changes and lead
  changes (gait purity 0.8-0.93 gates it down): desert walk -> trot slip 100 % of speed for a second, trot -> canter 21 %, canter ->
  gallop 10 % with 38 % of stances unlocked; campus trot -> canter 13 %. Between changes slip is 1-5 %. Phone, build, anatomy page not
  checked. See report §3h.
- [x] **Session 27 Oct 2026 (later) · Gait and lead changes** (`footlock.ts` only; no new assets). The lock's weight was multiplied
  by `smoothstep(0.6, 0.85, gaitPurity)`, so every foot, planted ones included, was cut loose during a blend. Removed the gate.
  Film beats, four starting phases, windows around the changes, before -> now: desert slip 0.74 -> 0.34 m/s, mid-stance frames
  unlocked 13.3 -> 0.0 %; campus 0.52 -> 0.20 m/s, 11.3 -> 0.5 %; at 1/60 s 0.74 -> 0.39 and 0.62 -> 0.44. Per second (desert):
  walk -> trot 26 -> 12 %, trot -> canter 17 -> 8 %, canter -> gallop 11 -> 3 %. Steady gaits unchanged. Tried and dropped: a
  per-foot vote gate (worse, 500 mm frames), planting from the pose (worse), a slower release (one 411 mm jump). Open: a start from
  standing slips 21 % of 0.6 m/s for a second; lock frame-to-frame displacement max 119 vs 89 mm; no frame looked at by eye in a
  blend; phone, build, anatomy page not checked. See report §3i.
- [x] **Session 27 Oct 2026 (later still) · Start from standing** (`footlock.ts` only; no new assets). The lock only ran above 0.4 m/s,
  and the walk takes about a second to get there, so planted feet skated at up to the body's speed. The lock now starts once the walk
  holds 0.4 of the pose (about 0.3 m/s) while the horse is not slowing, and stops under 0.4 m/s and falling as before (a latch). Swept
  0.02-0.9: from the first moment it nearly stops the skating (0.04 m/s) but a hind foot floats 3-5 cm (7 % of mid-stance frames over
  2 cm); 0.4 halves the skating with the float where it was. Four phases, 1/120 s, planted-foot speed rms / max: desert stand -> walk
  0.23 / 2.0 -> 0.13 / 1.1 m/s (sensor slip 0.10 -> 0.01), campus stand -> trot 0.27 -> 0.21; hover 1.9 -> 2.0 % over 2 cm, none over
  4 cm; whole film beats unchanged (desert 0.29 -> 0.28, campus 0.24 -> 0.24). **Own error corrected:** my QA runs carried state
  (acceleration, exertion, stop cooldown) from one run to the next, which gave a false campus regression; runs now start clean and
  repeat. **Found, not fixed:** the stop (below 0.4 m/s the lock lets go of all four feet in 50 ms, mid-stance ones included): planted
  feet up to 7.7 m/s in the worst phase, 12 % of mid-stance frames unlocked; same as before this pass. Also open: one 3.8 m/s frame
  at the campus walk -> trot change; skating remains for the first 0.3 s. One frame at 1440 and 390 checked by eye; phone, build,
  anatomy page not checked. See report §3j.
- [x] **Session 27 Oct 2026 (end of day) · The stop** (`footlock.ts` only; no new assets). Two causes. (1) Under 0.4 m/s the lock let
  go of every planted foot in 50 ms, up to 12 cm from where the pose wanted it (7.7 m/s). Now such a foot's anchor slides to the pose's
  toe at 1 m/s (`STOP_SLIDE_MPS`), then lets go. (2) Found while measuring: a foot that had begun to let go and whose stance window
  reopened at a gait change was pulled 13-20 cm back to its old anchor (the 411-435 mm jump of the earlier passes); it now takes a new
  anchor. Four phases, committed -> now, planted-foot speed rms / max: stop from 1.5 m/s 0.67 / 5.9 -> 0.34 / 1.0 m/s (unlocked 5.8 ->
  0 %); film end beat (campus, 5.2 m/s stop) 1.34 / 37.5 -> 0.59 / 9.0 (unlocked 8.8 -> 2.3 %, largest lock jump 360 -> 127 mm, 1/120 s);
  from 5.2 m/s the largest jump 435 -> 106 mm. Starts, desert and campus beats unchanged; `npm test` 84/84. Tried and removed: a lift-off
  release scaled to the anchor's distance (worse at canter: 604 mm jumps). **Not fixed:** flicks while slowing through the gaits (toe
  over 5 m/s: 69 and 88 frames from 3.4 and 5.2 m/s; a third are the clip's own swing, a third lift-offs from a far anchor); a foot may
  glide up to 1 m/s for ~80 ms after standstill; the 5.2 m/s planted maximum reads higher (6.6 -> 15.8, a reclassified flick, not
  checked frame by frame). Stills only; phone, build, anatomy page not checked. See report §3k.
- [x] **Session 27 Oct 2026 (night) · Lift-offs while slowing** (`footlock.ts` only; no new assets). Logged every release in the stops:
  while the horse slows through a walk or slow trot the anchor is 40-60 cm from the clip's toe at the lift-off (not 10-25 cm), and the
  50 ms release flicks the toe 8-13 m/s (my reading: the stride phase advances across a changing stride-length blend; not isolated).
  While slowing by more than 0.3 m/s2 a lift-off now lasts 1.5 x distance / (1 + 2 x body speed), 50 ms to 0.3 s; a foot letting go
  when its stance reopens re-anchors once its toe is within 3 cm of the clip's. Four phases, committed -> now: lock-driven frames over
  5 m/s 25 -> 4 (3.4 m/s stop) and 30 -> 5 (5.2 m/s stop) at 1/120 s; film end beat 32 -> 9, ground rms 1.82 -> 1.69; largest lock jump
  106 -> 94 mm (5.2 m/s stop). Other beats and starts identical to the printed figures; `npm test` 84/84. Softer caps (0.5-1 + 1 x v)
  and applying it to every lift-off were tried and rejected (jumps of 260-396 mm at canter, 328 mm in the desert's walk -> trot).
  **Not fixed:** the over-5 m/s frames that remain are the clip's own toe in the gait blends (62 of 115 in the end beat), so ground
  maxima barely moved, and one frame each rose (9.0 -> 11.4 m/s planted, 19.3 -> 21.2 ground at 1/60 s); the root is in the
  stride-phase advance in `locomotion.ts` (**corrected in the next entry: it is not**). Stills only; village, steeper stops, phone,
  build, anatomy page not checked. See report §3l.
- [x] **Session 27 Oct 2026 (night, later) · The anchor distance: not the stride length, the clips' footfall timing** (`locomotion.ts`
  only; no new assets). Tested the stride-length-blend hypothesis with the lock off: advancing the phase by the dominant clip's own stride
  length changes nothing (stances with a changing dominant clip: 478 -> 488 mm of clip-toe drift; the arithmetic says the weighted slips
  cancel). The cause is that walk and trot are authored half a cycle apart for the hind legs, so at the shared phase one has a foot in
  stance where the other has it in swing and the cross-fade puts the foot halfway (67 cm apart at phase 0.45). Each gait clip now plays at
  the stride phase plus an offset (walk 0, trot and faster 0.52; `GAIT_PHASE_OFFSET`, derived from the clips' toe paths; 0.49-0.57 work,
  0.60 and above do not). Four phases, previous commit -> now: stop from 3.4 m/s planted-foot speed 0.54 / 8.6 -> 0.30 / 1.0 m/s, frames
  over 5 m/s 50 -> 0, unlocked 3.4 -> 0 %; from 5.2 m/s 0.68 / 15.8 -> 0.41 / 6.0, unlocked 3.7 -> 0; film end beat ground rms 1.69 -> 1.46,
  frames over 5 m/s 115 -> 93; campus beat slip 0.24 -> 0.18, stand -> trot 0.17 -> 0.02 (the 3.8 m/s frame is gone); steady gaits and a
  lead change unchanged. Aligning trot with canter (best 0.25) was tried and dropped: the cost is flat and the results jump from one offset
  to the next (desert speed-up slip 0.29 -> 0.61 m/s at the geometric best). **Worse by a little:** desert beat at 1/60 s (slip 0.32 ->
  0.35), end beat ground max at 1/120 s (18.8 -> 21.5 m/s), the 5.2 m/s stop's largest lock jump at 1/60 s (144 -> 171 mm). **Not done:**
  trot <-> canter, canter <-> gallop alignment (the canter -> trot part of the 5.2 m/s stop still has 43 frames over 5 m/s). Stills only;
  village, phone, build, anatomy page not checked. See report §3m.
- [x] **Session 28 Oct 2026 · Trot-canter and canter-gallop alignment, with twelve phases and both leads** (`locomotion.ts` only; no new
  assets). Method: stance-weighted foot-position cost at 80 phase samples, then twelve starting phases, the lead forced, four transitions
  as speed-ups and slow-downs, and a keep rule fixed beforehand. **Trot -> canter is not kept (reversed in the next entry: the campus
  "regression" was four-phase luck):** each lead at its own optimum (right
  +0.245, left +0.745) improves both directions (frames over 5 m/s 92 -> 33 and 96 -> 40 right, 79 -> 33 and 93 -> 38 left), but the
  campus beat gets worse at the lead change (slip 0.18 -> 0.31 m/s, a 14.1 m/s frame mid lead change); a common offset helps one lead and
  hurts the other (the trot is symmetric under half a cycle plus a left-right swap, the canters are not). **Canter -> gallop is kept:** one
  offset for both leads, gallop and sprint 0.52 -> 0.4225, canter and trot unchanged at 0.52; passes the rule on both leads and both
  directions (slow-down slip 0.35 -> 0.22 right, 0.37 -> 0.26 left; frames over 5 m/s 26 -> 21 and 34 -> 21; speed-up 61 -> 42 and 48 -> 21).
  The film's own gain is small: stop from 10 m/s frames over 5 m/s 128 -> 122, desert canter -> gallop jump 72 -> 61 mm (128 -> 95 at 1/60 s),
  sprint -> gallop jump 87 -> 99 mm at 1/60 s; stops from 1.5-5.2 m/s, end beat, campus beats, starts, lead changes unchanged. **Corrections
  to §3m:** the trot -> canter cost is not flat (13 cm under the median; the erratic results were four-phase noise); my first left-lead
  baseline had the left canter half a cycle off the committed one and was redone. **Not done:** aligning trot with canter for both leads
  (needs a lead-change blend of clips half a cycle apart, or re-authored clips). Stills only; village, phone, build, anatomy page not
  checked. See report §3n.
- [x] **Session 28 Oct 2026 (later) · Trot-canter alignment for both leads, kept** (`locomotion.ts` only; no new assets). Asked to change
  how a lead change blends canters half a cycle apart; found it is not needed. Flipping the lead at 20-24 phases of the stride shows the
  committed lead change already throws a foot at 8-15 m/s at 2-3 of 20 phases (my earlier 12-phase check missed them), the aligned canters
  are no worse at the present rate 3 (worst frame 15.2 -> 12.5 m/s, frames over 5 m/s 8.3 -> 6.0, jump 121 -> 116 mm; slip +10-12 %), and
  both faster and slower blends are worse. The campus "regression" of the previous entry was four-phase luck (twelve phases: slip 0.37 ->
  0.39, ground rms 1.45 -> 1.19, worst frame 15.2 -> 14.9 m/s). Kept: canter 0.765 right / 0.265 left (half a cycle apart), gallop and
  sprint 0.6675 / 0.1675 (so canter -> gallop stays aligned for each lead). Twelve phases, previous commit -> now: trot <-> canter frames
  over 5 m/s 92 -> 33 and 96 -> 40 right, 79 -> 33 and 93 -> 38 left; stop from 5.2 m/s planted-foot max 14.6 -> 7.1 m/s, frames over
  5 m/s 115 -> 62; desert beat 167 -> 122 and jump 139 -> 92 mm; campus beat ground rms 1.59 -> 1.26, frames 229 -> 138; end beat planted
  max 13.8 -> 7.9 m/s; steady gaits and starts unchanged. **Cost:** a lead change at gallop speed becomes much worse (frames over 5 m/s per
  change 2 -> 33), so the lead is no longer changed above 5.5 m/s (`LEAD_CHANGE_MAX_MPS`; the film has no lead change at gallop; a gallop
  turn keeps the previous lead). Also worse by a little: lock-driven frames in the 5.2 and 10 m/s stops (13 -> 18, 8 -> 18), the end beat's
  1/60 s planted max (10.2 -> 11.8), the desert sprint -> gallop jump (+10 %). **Not done:** a phase-gated lead change (the committed one
  has narrow bad phases). Stills only; village, phone, build, anatomy page not checked. See report §3o.
- [x] **Session 28 Oct 2026 (later) · The stallion film on the home page for everyone** (`components/hero/stallion-flags.ts`,
  `components/sections/home/StallionHero.tsx`). Asked why the desert, village and field with the horse are not on the home page. Cause: the
  whole stallion section was gated behind `?stallion=preview` / `NEXT_PUBLIC_STALLION_MODEL`, neither set, so plain `/` showed only the
  opening film and the doctrine. Now on by default; `?stallion=off` hides it for a visit (and no longer fetches the model: the hydration
  pass reads the server snapshot, so the preload checks the URL). Checked on the dev server at 1440 and 390: stage, desert, village and
  academy render with the horse, no console errors, no overflow at 390, nav clear; reduced motion gives the still hero (no chapters, by
  design). **Cost:** every `/` visit now downloads the hero model (1.2 MB, 0.8 MB phones) plus Draco. **Not done:** production build not
  re-run (dev server shares `.next`); faint chapter label over the pale village wall at 1440 (fixed in the next entry); the 2.5D environment
  brief still needs its three reference images. See report §3p.
- [x] **Session 28 Oct 2026 (later) · Chapter label readable on the pale scenes** (`components/sections/home/StallionHero.tsx` only). The
  desert, village and academy chapter label, "Skip the film" and the chapter buttons sat on the canvas with nothing holding them. Now a
  charcoal fade from the top and the bottom of the pinned frame while a chapter shows (off on the dark stage), ivory/sand type with a soft
  shadow, stronger button fills. Contrast at 1440 (brightest 3 % of the label vs median background): label 5.46 desert / 5.29 village /
  12.96 academy; line alone 5.0 / 4.68 / 11.95; "Skip the film" 8.44 / 6.22 / 11.85 (the first version with a gold number measured 2.97-3.15
  and was dropped). Re-checked all three chapters at 1440 and 390: no console errors, no overflow. **Not done:** chapter buttons' contrast
  not measured; production build not re-run. See report §3q.
- [x] **Session 28 Oct 2026 (later) · Owner's five fixes: scroll sticking, hero under the nav, curriculum bond, one curtain per page**
  (home + legend, curriculum, schools, cadets, science, safety, fleet). (1) The anatomy exhibit's OrbitControls took every wheel event
  over the canvas (wheel = zoom, `preventDefault`) and a vertical swipe on a phone (touch-action none), so the page stopped under the
  cursor; `enableZoom = false` and `touch-action: pan-y` in `public/anatomy/dual-body.html` (untracked file from another session, edit left
  uncommitted). Checked with real wheel events over the canvas: the page moves, no stall in the next 12 steps. Not reproduced before the
  change, read from the code. (2) Hero photographs on science, safety, parents and circuit now start below the fixed nav (`top-16 md:top-20`,
  charcoal behind), so the bar no longer covers the rider's helmet. Legend, schools, cadets, fleet heroes (3D/video/parallax) not changed.
  (3) /curriculum: the static dapple-grey photo that replaced the horse-and-hand sculpt is removed and the committed `BondHero` 3D is back
  (the static version is saved in the session scratchpad, not in git). It now fits: the canvas starts under the nav, the sculpt is scaled
  by height as well as width (`HEAD_SPAN`), the cut neck and sleeve fade out, the copy moves to the clear upper right on wide screens and
  under the stage on phones. The fit lives in `components/3d/HorseHandBond.tsx`, which also carries another session's uncommitted shader
  motion, so that file is left uncommitted. (4) One full-screen scroll curtain (the /parents "morning" scene) per page from
  `lib/content/curtains.ts` via `components/sections/shared/PageCurtain.tsx`, four existing photos and plain captions each (no figures, no
  health claims); caption fade strengthened in `CurtainChapters.tsx`. Removed: home `ImageCubeGallery` (section only; the component file stays),
  curriculum `CurriculumPhaseReel` and the batch photo band (component file stays). Kept: every link-bearing image section (schools arena
  reel, cadets drill reel, legend gallop video and closing band, fleet galleries) and each page's hero. Checked at 1440 and 390: curtains
  render on all eight pages, no page errors, no horizontal overflow, reduced motion gives four stacked frames. **Not done:** the anatomy
  exhibit's realistic Marwari and cadet (needs a modern-three port of the exhibit, offered as its own session); production build not re-run;
  `/schools` logs two `ERR_INVALID_URL` console errors from an image placeholder `data:` URL that predate this work.
- [x] **Session 28 Oct 2026 (later) · Pixel-horse loader off the main thread, horseman logo, stock photos out** (1) The loader's pixel horse
  now runs in a worker on an OffscreenCanvas (`public/animations/pixel-horse.worker.js`, driven by `components/motion/PixelHorse.tsx`), so
  its frame rate no longer depends on the page hydrating; browsers without OffscreenCanvas fall back to the main-thread engine. The engine's
  old rule "a frame over 120 ms counts as 16 ms" (which stalled then jumped the legs) is now a 100 ms cap on the real time. The gait follows
  the load: a calm canter that eases to a gallop over 1.5 s, then a longer finishing run once the page is ready. Checked: the worker starts,
  draws, reports the cycle and the overlay leaves; not measured on a throttled CPU or network. (2) The supplied horseman-with-lance drawing
  is the BSAH mark: `components/brand/CrestMark.tsx` paints it as a mask in the current text colour (nav on ivory and charcoal, footer,
  sign-in, seals; `public/brand/bsah-horseman*.webp`), plus `app/icon.png`, `app/apple-icon.png` and a new `app/opengraph-image.png`
  (system Didot, not the site fonts). The nav mark is 48 px. The council crest badge (`Crest`) is unchanged. (3) The two Pexels photos in
  the home first-ride panels are replaced by AI stills (`legend-today`, `legend-chetak`); the unused `ImageCubeGallery` still lists the same
  two stock files. **Not done:** realism of the home "Instrument" 3D plate (mane cards, coat): not reproduced here, the plate did not
  render in the headless browser; proposed as its own session.

## Session 24 Oct 2026 · Implementation brief (CLAUDE_IMPLEMENTATION_PROMPT.md), uncommitted on `session/2026-10-24-fx-integration`
- Anatomy: one light "One conversation. Two bodies." exhibit (`public/anatomy/dual-body.html` in a same-origin iframe via `components/sections/anatomy/DualBody.tsx`) on `/anatomy` and the homepage (Matrix → SomaticMap). The old dark three.js port (`dual-body/engine.ts`, `loft.ts`, `lib/content/anatomy-dualbody.ts`) and unused vendor loaders were removed. Developer tools, header and Google Fonts are gone; self-hosted fonts in `public/anatomy/fonts/`; seated cadet visible by default; idle motion, Walk/Trot/Canter, Play/Pause; pauses off screen; non-WebGL fallback.
- Homepage horse sequence restored before the Instrument; frame drawn for any entry point; chapters no longer overlap. Equipment only on `/equipment`.
- Curriculum bond hero: light, full width, horse from the left edge, sleeve to the right edge, copy below; shader-driven breathing, muzzle and hand drift (`components/3d/HorseHandBond.tsx`).
- Ledger: one photograph, four selectable ranks (tabs), the selected rank's pillars listed. Fleet: clear full-width Marwari photograph with approved copy. Citadel: solid editorial column, unwashed 3D stage, pins clipped to the stage and de-overlapped, phones stack in flow. Sovereign Council: light portrait grid with placeholder captions (`public/images/council/SOURCES.md`). Contact: editorial corridor selector (radios, URL kept in sync). Information desk: single prompt surface, no auto-question. Nav: solid surface, staff sign-in icon → `/admin/login`; login restyled ("Welcome to the academy").
- SiteParallax now waits until React has hydrated a section before writing styles (fixed intermittent hydration warnings on /fleet and /contact).
- Verified in the cloud sandbox: typecheck, eslint on every edited file (0 errors), `npm test` 79/79, `git diff --check`; interaction tests and 1440×900 / 390×844 screenshots of every listed route (images and videos not copied to the sandbox show as gradients).

## Session 25 Oct 2026 · Three Codrops repos, used for real (uncommitted on `session/2026-10-24-fx-integration`)
Owner's brief: stop approximating the uploaded repos; use their techniques on the site, each in a different place, and put the Predator effect on the Marwari horse. Licences and what was and was not taken: `docs/THIRD_PARTY.md`.
- **`/legend` · The museum** (`components/sections/legend/museum/MarwariMuseum.tsx`, engine in `lib/museum/*`, scene in `components/3d/museum/*`): a scroll-driven 3D corridor hung with six Marwari-story plates (Arvista's engine idea, none of its art): sticky stage in a tall track, GSAP timeline scrubbed by Lenis, camera waypoints with lens shift, quality tiers, procedural + CC0 textures, canvas mounted only near the viewport. Chapter navigation, skip link, keyboard focus handover, "The six plates" catalogue (`PlatesCatalogue`) always in the page. Reduced motion or no WebGL: a short note plus the catalogue.
- **`/legend` · The last exhibit** (`LastExhibit`, `components/3d/cloak/*`): the Marwari model under a TSL "cloak" that dissolves the coat to glass and back (Predator's technique, new shader). Hover, press-and-hold and pin; poster fallback.
- **`/fleet` · Light the stallion** (`components/sections/fleet/LightTheStable.tsx`, `components/3d/relight/*`): the Codrops relighting technique (MIT) on three studbook portraits; the pointer is a lantern. Fixed a texture-upload overrun (depth texture resized without being released).
- **Not neural:** the three depth maps are classical luminance bas-reliefs (`scripts/make-relief-depth.py`) because Hugging Face is unreachable from the sandbox; replace `public/images/relight/*-depth.webp` with Depth Anything V2 Small output for measured depth.
- **Open:** the exhibit is verified with a stand-in model only; test with `public/models/marwari-hero.glb` on the Mac. Museum plates are placeholder illustrations and say so.

## Session 25 Oct 2026 · Owner's seven fixes after the first review (uncommitted on `feature/marwari-3d-production`)
1. **Quote that never fully inked** (`Monolith`, `/why` and `/about`): the word-by-word reveal tracked the whole section (far taller than the text), so the last lines were still grey while being read. It now tracks the paragraph and every word is dark by the time the paragraph fits on screen (39 of 39 words at full ink when the foot reaches the bottom edge); reduced motion shows full ink at once. The smudged black shadow under the motto is gone.
2. **Kinetic stage redesigned** (`MaskedLineKineticStage`, used on `/safety` and `/about`): the looping boxes, two replay buttons and ping pill are gone. Now one rule, a two-voice headline whose words rise once, and three numbered columns. No GSAP or SplitText in it any more. Copy untouched (see "For the owner" below).
3. **Campus (estate) crop fixed**: the 3D stage was `w-full` *and* offset 46% from the left, so it was 1440 px wide inside an 806 px column and the right 40% of the model was clipped. `lg:w-auto` fixes the box; the camera now backs off in proportion to the stage's shape, the picture is shifted clear of the menu cards, and the canvas follows the box with a ResizeObserver. Whole campus visible at 390, 820, 1440 and 1920 for all tiers.
4. **3D loading** (`/schools`: India relief map, campus, Hyderabad diorama): (a) the relief map built two 1024 x 1024 textures pixel by pixel on the main thread (914 ms on a laptop, 3.8 s at 4x CPU); they are now baked to two WebP files (86 KB, `scripts/bake-india-textures.mjs`; the generator stays as the fallback). (b) The scenes are code-split and mounted a screen ahead (code fetched three screens ahead), shaders compile off the main thread (`compileAsync`, hidden tiers included) before the first frame. (c) A still of each scene (13 to 42 KB WebP) shows from first paint and fades when the live scene has drawn, so no panel is blank and a device without WebGL still sees the picture. (d) Pin and marker projections no longer re-render the section ~12 times a second. (e) Low-tier devices skip anti-aliasing and use a smaller shadow map and pixel ratio. Production build, 4x CPU and 4 Mbps: blocking time in the first 6 s 6.3 s to 3.0 s, India map ready inside 6 s (was not), one WebGL context at load instead of two.
5. **Presentation box rebuilt** (`TrojanBox`): a CSS 3D model with a hinged lid, leather sleeve, brass seal and foam cut-outs holding the 350 ml gift, passport and invitation; sways until touched, drags with momentum, "Open the box" swings the lid and raises the contents; slider and button for keyboard. Reduced motion: no sway, no momentum, lid changes at once. Stays inside its stage open or closed at 390, 820, 1440, 1920. Copy kept, "design concept" note kept.
6. **Footer film shown whole**: the viaduct-and-stagecoach video was `object-fit: cover` in a 12svh-overlapped strip, so only the middle band showed. It is now the full 16:9 frame edge to edge with the footer text over its blank sky. Duplicate legal links (About, Lore of the Bards twice) removed.
7. **Museum first on `/legend`**: the walk now opens the page (chapter 0), its exits point at the story ("Begin the story", "Skip the walk"), the last exhibit becomes chapter XI. Its loading screen shows a still of the closed doors instead of a flat panel.
- Verified: lint (0 errors in every source file; the full `npm run lint` still reports 34 errors, all in the vendored `public/anatomy/vendor/*.js` from the earlier anatomy work, which the ESLint config does not ignore), `typecheck`, `npm run build` (61 pages), `npm test` 84/84; production build at 390 and 1440 on `/`, `/why`, `/about`, `/safety`, `/legend`, `/schools`: no horizontal overflow, one h1, no page errors; reduced motion checked for the quote, the stage and the box; Playwright (own headless Chromium, software GL) screenshots of every changed section.
- Not verified: real GPUs, Safari, real phones (the 3D box uses CSS 3D and `cqw` units: Safari 16+).
- **/safety stage text rewritten (same day, at the owner's request):** the engineering-sounding lines ("45 km/h", "45 kN composite buffer", "break-away springs", "80 px recovery") were not in the blueprint or the claims ledger and are gone. The three principles are now "The basics before speed", "Taught before the canter" (the fall) and "Checked before the cadet" (the horse), and the caption names them; every sentence is ledger wording ("trains an upright, stacked posture") or an existing order of the day (orders 01-07), no figures, no new equipment. The headline and the label are unchanged.
- **/fleet studbook line (same day):** `StudbookSelectorDrum` described the Kathiawari charger's revaal as holding "absolute saddle stability at 45 km/h" (not in the blueprint, which gives about 35 km/h for a gallop). It now reads "Famous for the revaal, a smooth natural pace that is easy on the rider." (the wording of `lib/content/legend.ts`). That component is not imported by any page yet, so nothing on the live site changed; its Sindhi entry's unsourced "ENDURANCE: 60+ KM/DAY" is now "ENDURANCE: BUILT FOR DISTANCE" (blueprint wording, no figure).
- **Still open:** the `royal` card image in `CitadelConfigurator` is invalid base64 (so the console shows ERR_INVALID_URL and the card falls back to the plan drawing); the three card images should be files, not inline strings.

## Session 26 Oct 2026 · Marwari cinematic realism, Layer 0 audit (audit only; branch `feature/marwari-film-world`, baseline `223ce67`)
Owner's directive: take the Marwari to film-grade realism, but audit first and ask before asset replacement, re-rigging, a new render path or new tooling. **No product file, asset or config was changed.** Added: `docs/MARWARI_CINEMATIC_AUDIT.md` (audit, requirements matrix, ranked blockers, gated plan), `docs/qa/marwari-cinematic/` (60+ baseline frames and evidence JSON) and `tools/qa-marwari/` (the harness, so before/after use identical cameras and pinned assets).
- **Verdict:** a competent real-time character, not cinematic. Identity reads (lyre ears, arch, black Kala); coat (2048 px brown-leaning bake, 1.6 mm texels everywhere, no fur detail), mane and tail (stair-stepped alpha ribbons, sheet tail), head (no nostril, lips, lids; eye domes), lighting (no AO, no post, hero has no shadow) and procedural sets keep it below the bar.
- **New findings:** the black stallion reads chestnut / mahogany at 03:00, 06:00, 09:00 and 18:00 in the hero (light follows the visitor's clock); the eye domes sit about 2.3 cm above the sculpted sockets in the bind pose; each place re-entry leaks 3 textures, each `/` ↔ `/cadets` round trip adds about 0.7 MB heap and 19 listeners, and the stage's WebGL context is not released on unmount.
- **Measured (M2, production server; not a phone):** hero 62 fps, desert 61, village 61, academy 55 at retina (adaptive tier engaged under load 26); synchronous render cost 3 / 5 / 8 to 11 / 16 to 18 ms; phone profile 55 to 61 fps at 2 to 5 ms; GLB 1.03 MB (mobile 0.62 MB) on the wire, horse ready 2.0 s localhost, 29.5 s on Slow 4G (it starts loading only after hydration, about 9 s); GPU memory about 133 to 194 MB desktop (estimate). Gaits re-verified on the current clips: footfall order, suspension (trot 10 %, canter 15 %, gallop 28 %), slip 0.5 to 6.1 % with the lock (10 to 15 % without).
- **Checks:** typecheck pass; lint 34 errors, all in vendored `public/anatomy/vendor/*.js`; `npm test` 84 / 84; `npm run build` pass; existing e2e smoke 16 passed, 2 failed (`verify` unknown code, staff-console redirect; not horse routes, not investigated). Not run: phone, Safari, Firefox, axe, Lighthouse.
- **Conflict to settle:** the `Realistic Marwari horse 3D model` session is editing `footlock.ts` / `locomotion.ts` and re-exporting the GLBs in the same checkout; proposed split in the audit §1.2.
- **Waiting on the owner:** Gate A go-ahead (code-only: coat / light grade, eye re-seat, hair shading, micro-detail, optional five-shot camera, disposal fixes, place polish), Gate B choices (post stack, head / coat / hair asset pass, pre-rendered plates, deleting about 43 MB of unreferenced legacy GLBs). Nothing pushed, merged or deployed.

## Session 26 Oct 2026 · Relighting at the demos' quality (uncommitted)
- **Neural depth maps:** `scripts/make-depth.py` runs Depth Anything V2 Small (Apache-2.0, int8 ONNX, SHA-256 checked against Hugging Face) in two passes and gives the subject most of the tonal range. The three `/fleet` portraits now have true head-and-ears depth; the old classical maps are superseded. Licence notes: `docs/THIRD_PARTY.md`.
- **`/anatomy` · "Read it in stone"** (S72, mirrored): a new marble study of a Marwari head (Higgsfield GPT Image 2.5, 2k; labelled as an illustration) under the original demo's marble preset, after the ear dial. The scene is the shared `components/sections/shared/RelightScene.tsx`, which `/fleet` now also uses; presets are named (`lantern`, `marble`) so server pages never import three.
- Lantern light kept warm and near; marble light broader so the stone reads white. Verified: typecheck, lint on touched files, build, 1440 and 390 screenshots of both scenes.

## Session 27 Oct 2026 · Marwari cinematic realism, Gate A applied (A1 to A7; uncommitted, not pushed; branch `feature/marwari-film-world`)
Owner approved Gate A (code only, reversible; no GLB, rig, post stack, new dependency or tooling; `footlock.ts` and `locomotion.ts` untouched). Full report with before / after frames: `docs/MARWARI_CINEMATIC_AUDIT.md` §11; captures in `docs/qa/marwari-cinematic/after/A1`..`A7`; harness in `tools/qa-marwari/`.
- **A1 black stays black:** new `components/3d/marwari-coat.ts` (neutral, luminance-capped coat albedo, warmth carried by the specular, rim and sheen), `studio.ts` (a studio environment built from emissive panels, replaces the room environment), `contact.ts` (hoof contact blobs and a ground patch), `daylight()` stops rebalanced. Mean warm bias (R minus B over a fixed body box, hero crop) at 06:00 14.6 to 4.7, at 18:00 4.7 to 2.5, at noon 4.8 to 2.0.
- **A2 eyes:** `marwari-eye.ts` re-seats each dome into its painted socket at load (guarded by the known positions, so a fixed re-export is left alone) and paints iris, pupil and limbal ring in the shader.
- **A3 hair:** `marwari-hair.ts`: alpha to coverage, strand shaping, Kajiya-Kay highlight, flutter; tail and mane streaming gains in `life.ts`.
- **A4 coat micro-detail:** hair-scale bump and anisotropy along the flow (`aFlow` attribute from the skin weights), region roughness, calmer pastern creases.
- **A5 camera:** `components/hero/reveal.ts` plus a "Play the reveal" button in `StallionStage` (hidden under reduced motion; any key, touch, wheel or scroll hands the camera back in 1.2 s): reveal from darkness, eye, ears, anatomy pass, full stallion, with captions. Mobile hero fit (muzzle no longer cut at 390 px, ears clear of the header at 768 px). Academy camera keeps out of avenue trunks, crowns and lamp posts.
- **A6 lifecycle:** the PMREM render target is disposed, not just its texture (the "+3 textures per place re-entry" is gone: 15 / 18 / 18 across repeated entries); `releaseRenderer()` frees the WebGL context when the canvas has left the page (stage and anatomy plate); the hero preloads its GLB and the Draco decoder as soon as it knows it will show the stallion; production builds request the GLBs as `?v=<content hash>` and serve only that URL `immutable` (`next.config.mjs`, additive); `FilmEngine.setPreset("auto" | "high" | "medium" | "low")`, `?quality=` on the home page.
- **A7 academy:** lighter, warmer gravel; avenue trees every 28 m instead of 14 and a little smaller; hedges replaced by a timber post-and-rail paddock fence; sun-bleached patches in the grass. Desert and village were not changed.
- **Checks:** lint 0 errors in the files touched (34 remain in vendored `public/anatomy/vendor/*.js`, unchanged), typecheck, `npm test` 84 / 84, `npm run build`, e2e smoke 17 passed / 1 failed (staff-console redirect; baseline 16 / 2), reduced motion (still frame, no reveal button), keyboard focus on the new button (2 px outline, first stop in the stage).
- **Measured (M2, not a phone; baseline commit and working tree as two dev servers, alternating, load 9 to 12):** no frame-cost change: 62.5 fps capped on both sides; sync render 3 to 4 ms hero, 6 desert, 7 village, 9 to 10 academy at 2x; GPU about +0.5 ms in the hero; draw calls +4 to +5; academy triangles -12 %. Textures stable per place; WebGL contexts over ten round trips 3 to 5 (was 3 to 15); heap +0.2 MB a trip (was +0.7); model request starts 6.0 s on Slow 4G (was 9.1 s), horse ready 26.8 s (was 29.5 s). The baseline's "academy 16 to 18 ms" was taken at load 26; quiet it is 9 to 10 ms. Details and the method: audit §11.3 to §11.5.
- **Not done / not verified:** desert and village polish; a phone, Safari or Firefox; whether `releaseRenderer()` itself fires in the round-trip test (contexts stopped accumulating, the cause is not isolated); the e2e run used a wrapper because no cached Playwright matched the installed Chromium.
- **For the owner:** the `next.config.mjs` change is the one flagged item (a content hash in the model URLs and an `immutable` header on that URL only; dev unchanged). Nothing committed or pushed.

- [x] **Session 28 Oct 2026 · Anatomy exhibit: the real Marwari and a cadet (owner request: "a more realistic model… and also the cadet").** Branch `feature/marwari-film-world`; nothing pushed.
  - **What changed.** `public/anatomy/dual-body.html` no longer builds a procedural cartoon on three r128. It is a module page (`public/anatomy/exhibit.js`, import map to vendored three r186 + the site's Marwari loader/coat/eye/hair helpers, `scripts/build-anatomy-vendor.mjs`). The horse is the hero's black Marwari (`public/models/anatomy-exhibit.glb`, 1.7 MB: same rig, all 18 clips); Walk, Trot and Canter play its own clips (0.7 x real speed, with the stride scrubber and the 5 stride dots). Idle uses Idle_Breathing, Blink, Ear_Rotate, Tail_Sway, Mane_Sway. The `bsah-anatomy-visibility` / `bsah-anatomy-height` contract, `enableZoom = false`, `touch-action: pan-y`, pause off screen, the WebGL fallback and `?nowebgl` are kept.
  - **Cadet** (`public/models/cadet-rider.glb`, 75 KB): built procedurally in Blender (`tools/blender/06_exhibit/build_cadet.py`) on its own 5-bone rig, in the horse's rest space, seated on the saddle: hard hat with peak and chin strap, black jacket with brass buttons, white stock, white breeches, tall boots in stirrups, gloves on the reins. Proportions of a 1.65 m rider (sitting height about 0.88 m, thigh 0.41, shin 0.40; heel under hip, ear-shoulder-hip-heel plumb). It rides four skinned vertices of the coat under the saddle, so it follows the real deformation of the back; the spine keeps a lagged share of the seat's tilt (0.55 / 0.34 / 0.2 / 0.12 for spine, chest, neck, head). **Chosen over a downloaded or AI-generated figure** because there is none in the repo, nothing downloaded has a known licence, and a generated mesh would need a rig and a seated pose anyway. **It is a stylised, uniformed figure, not photorealistic**: the face is simple (eyes, nose, lips, ears under the hat).
  - **Bone and Muscle come from the same rig and coat** (`build_skeleton.py`, `build_muscles.py`; all of it re-runs with `sh tools/blender/06_exhibit/build_all.sh`). Skeleton: 80 objects, 42,046 polys (skull, jaw, teeth, 7 cervical, 18 thoracic, 6 lumbar, sacrum, 14 caudal, 18 ribs a side, sternum, scapula, humerus, radius/ulna, carpus, cannon with splints, sesamoids, pasterns, coffin bones, pelvis, femur, patella, tibia, hock). Joints come from the armature; section sizes are measured on the coat by ray casts and every vertex is pulled inside the coat; skin weights are copied from the nearest coat vertex (same side only). **The bones are anatomically shaped but stylised, not a scanned skeleton.** Muscles: 30 named muscles plus a deep fascia layer (24,045 polys), each carved out of the coat's own surface (faces within a spindle around a path placed from the rig joints, inset along the normals, deeper at the border so the fascia shows as a seam). They carry the coat's skin weights, so they deform exactly like the coat. **They are a surface muscle map, not volumetric muscles**; their borders are stepped at mesh resolution (about 1 cm), and muscle origins and insertions are placed by eye against anatomy references, not measured from a specimen.
  - **Measured against the coat** (`validate_motion.py`: evaluated skinned meshes against the evaluated coat, 6 frames per clip). Rest pose: bones 92 of 40,550 vertices outside, worst 1.6 cm; muscles 310 of 27,808 outside, worst 2.8 cm. Walk / Trot / Canter: bone vertices outside 0.36 % / 1.37 % / 2.21 %, **worst 16.1 / 18.5 / 21.7 cm**; muscle vertices outside 1.15 % / 1.60 % / 1.93 %, worst 3.0 cm. The large bone figures are a few hundred vertices at the hip (femoral head, ischium) and single points on the humerus and ribs, where the rig's own skinning folds the coat in the gallop-like gaits; the ghost coat is 10 to 34 % opaque in those views, so they show as a short spike at the hip in the canter. Not fixed.
  - **Tack** (saddle with flaps, girth, bridle, bit, stirrups on leathers, reins): built in Blender and fitted to the coat; the saddle is rigid on the seat frame, the girth and bridle are skinned. The reins run through an anchor outside the neck. They look like a general-purpose saddle and a plain bridle, not a specific make.
  - **Right column redesigned (owner, same day):** three system rows (Brain / Heart / Spine, mapped to the three connections), a segmented View control (Align / Bone / Muscle / Coat), a Walk / Trot / Canter segmented control with a play button, the stride scrubber and a switch for the rider. Sliding pills, springs and press/hover feedback use the site's `motion` library (vanilla build, `public/anatomy/vendor/motion.js`); nothing animates under reduced motion. Choosing a system fades in an obsidian spotlight behind the horse and the golden alignment lines; the readout under the stage ("Pelvic kinematics: 3D core realignment") shows the seat's lift in mm and tilt in degrees **measured from the model each frame**.
  - **Copy follows the claims ledger, not the pasted brief.** The brief's "40 % cortisol", "300+ muscles", "permanently reverses tech-neck" and "zero impact" are "No" rows of Blueprint Part 9 and are not on the page. Used instead: "about a hundred" pelvic moves a minute at the walk (ledger: supported), "lower stress hormones in children (one trial: Pendry, Smith & Roeter, 2014)", "steady, moderate effort" for the heart and lungs (no BPM figure).
  - **Checks:** `npm run lint` 0 errors (20 warnings, none in these files; vendored files ignored in `eslint.config.mjs`), `npm run typecheck` clean. Headless Chromium (Playwright, software GL), 1440 and 390: every view mode, the three gaits, rider on and off, 0 console errors, no horizontal overflow; captures in `docs/qa/anatomy-exhibit/`. Real wheel events over the canvas inside `/anatomy` scrolled the page by 500 px for 5 ticks (the exhibit takes no wheel). Reduced motion: two stage captures 1.5 s apart are byte-identical (standing pose, hair flutter off); a gait chosen by hand still plays.
  - **Not done / not verified:** no frame-rate measurement (headless software GL is not a number worth quoting) and no phone, Safari or Firefox; `npm run build` not run (the dev server was using `.next`); load time is about 6 s in dev (1.7 MB model plus 2.3 MB of unminified three modules). **The first model on the home page (the dark Instrument stallion with hotspots) was not touched:** the brief's five-node matrix (ears, neck, saddle spine, flank, fetlock) and the Crisis / Cure slider need ledger-safe copy and are not built. `components/sections/anatomy/DualBody.tsx` (the iframe wrapper) is another session's uncommitted work and is unchanged by this commit.
- [x] **Home: seal section and doors (28 Oct 2026, owner's request).**
  - The crumpled-paper block and its "Tactile Reveal Controls" are gone from `HomeVerifier` (`components/sections/home/HomeConvert.tsx`); what stays is a slim passport-registry bar (the real `Verifier` field, a link to `/verify`). `CrumpledPaperReveal` is untouched and still used by `/verify`.
  - The home scroll curtain moved into that slot (`app/page.tsx`: curtain, then the seal bar) and no longer uses `/legend` photographs: `lib/content/curtains.ts` home set is `heroDust`, `riderLance`, `dustWall`, `dustPlume`, the only four stills no other page uses. Two of them are atmospheric dust frames until the shoot supplies more.
  - "Through the Gate" (`Doors.tsx`) rebuilt: a chip row to jump to your door, three portrait doors (same three photographs) each with two next steps and one solid call to action, plus a "Talk to the academy" link. 390 and 1440 checked; lint and typecheck pass; production build not run (the dev server holds `.next`).
  - Not done: no image was regenerated; which stills look AI-generated is the owner's call and needs new files.

- [x] **Accounts for students, parents, teachers and schools (28 Oct 2026, owner's request: "anyone can create an account when I press admin login … connected to Supabase").** Branch `feature/marwari-film-world`; nothing pushed, **not applied to any Supabase project**. Full note and the brief I held it to: `docs/ACCOUNTS.md`.
  - `/admin/login` now has "Sign in" and "Create an account" (`?mode=create`): pick student, parent, teacher or school, then only that kind's questions (`lib/accounts/kinds.ts`, shared by the form and the server action), consent with a link to the privacy notice, a honeypot, 5 sign-ups an hour per connection, generic errors, the staff password rule. Sign-in sends staff to `/admin` and members to the new `/account` (their details, honest next steps per kind, and the coarse progress of enquiries made with their confirmed e-mail). `/admin/accounts` (new "Accounts" tab) shows counts per kind, "awaiting review", a kind/status filter, what each person gave, and approve / hold / reactivate, each audited.
  - **Database** (`supabase/migrations/20261028000900_member_accounts.sql`): `member_accounts` + the sign-up trigger extended; every self-service account stays `profiles.role = 'cadet'` (nobody can promote themselves), students and parents are active, teachers and schools wait for review, members cannot edit kind or status (column grants), review goes through `review_member_account()` (staff only, audited), `my_enquiries()` needs a confirmed e-mail. **Checks:** 38 new SQL tests, 214 in the suite, 0 failed on a throwaway Postgres 18; 13 new unit tests, 97 in `npm test`, 0 failed; `npm run lint` 0 errors, `npm run typecheck` clean; headless Chromium at 1440 and 390: both views, every role's fields, keyboard focus ring on the role cards, no horizontal overflow, validation message from the server, `/account` signed out goes to the login page (captures in `docs/qa/accounts/`).
  - **Not verified:** nothing was run against a live Supabase: the project in `.env.local` (`bsah-academy`) is INACTIVE (paused) and the readiness notes name a different shared one; I changed neither. `/account` and `/admin/accounts` behind a sign-in were not seen with real data. To switch on: apply the migration, keep "Confirm e-mail" on, allow `/auth/confirm` in the redirect list, sign up once, then check both pages. `app/admin/login/page.tsx` also carries another session's uncommitted crest redesign (the two edits touch the same lines), committed with it.

## Session 28 Oct 2026 · Home stallion: the five-node matrix (branch `feature/marwari-film-world`)
Owner asked (28 Oct) that the client brief's anatomy content appear on both 3D horses of the home page; the exhibit ("One conversation. Two bodies.") was done earlier the same day, this is the dark "Instrument" stallion (`SpecimenPlate` + `Anatomy3DHorse`).
- **What changed:** choosing a hotspot (marker, list button, or keyboard) still flies the camera in; it now also opens a detail panel with the part and its anatomy, what it teaches the rider, what it builds, and a labelled legend line. Nodes: Ears, Neck (cervical crest), Saddle spine (thoracic axis), Flank, Fetlock and hoof (home list: reins replaced by flank; reins stays on the `/anatomy` plate). Copy: `instrumentNodes` in `lib/content/anatomy.ts`. Panel: new `components/sections/anatomy/NodePanel.tsx` (`motion`: one fade and slide, a brass rule that draws, rows in turn; reduced motion fades only). From `lg` up, and in full screen, the panel is a plate over the canvas and the camera slides the chosen part clear of it (`setViewOffset`, eased); below `lg` the same panel sits under the plate, with the list above it so nothing jumps. Close button, Reset view and Escape return to the whole horse. The still archive plate (reduced motion default, 3D fallback) shows the same panel under it.
- **Claims:** ledger wording only (Blueprint Part 9): ears curve inward, tips touch, 180 degrees; "about a hundred" pelvic moves a minute at a walk; the one randomised trial (Pendry, Smith & Roeter, 2014) cited on the Ears panel, as in `Matrix.tsx`; "upright, stacked posture"; "deep core, back and inner-thigh muscles"; "low impact on knees and ankles". Folklore (ears toward ambushers in the dark, thigh pressure for the lance, no iron shoes on soft sand, bareback seat, stablemen reading the neck) is in the legend line only, phrased "is said / are said", under the label "Legend, as told". Not used: any of the five "No" rows (40 percent cortisol, 300+ muscles, permanently reverses tech-neck, zero joint impact, 110 pelvic impulses), BPM zones, gram tensions.
- **Also fixed on the way:** at 390 px the Ears and Fetlock markers sat under the view controls and the gait pills in the overview, so taps landed on the controls (markers are now above the controls, below the panel); the fetlock highlight now covers fetlock to coronet (was the hoof only) and the camera backs off so the hooves are not cropped; the "3D Specimen" caption hides while a point is open; markers and 2D markers have a visible focus ring.
- **Verified:** `npm run lint` 0 errors (20 warnings, all in `tools/qa-marwari`), `npm run typecheck` clean; own headless Chrome (software GL) on the dev server at 1440 and 390: every node by marker and by list, top 120 px clear of the nav, panel inside the canvas, keyboard (Enter selects, `aria-pressed`, gold outline, Escape and the close button return), touch taps at 390, full screen at 1440 and 390 (side panel / bottom sheet above the gait pills), reduced motion (2D plate by default; the still 3D view shows the panel with opacity only, no transform); no console or page errors. Captures: `docs/qa/home-instrument/`.
- **Not verified:** `next build` (the :3100 dev server holds `.next`), a real GPU, Safari, a real phone (touch was emulated), a screen reader (the panel sits in an `aria-live="polite"` region and reads in full on each choice), frame rate.

- [x] **Session 28 Oct 2026 · Join and sign in on one page (owner request, Taj members' login as the reference).** Local commit, not pushed.
  - `/admin/login` is now one page with two doors, as in the reference: **"Not a member? Join now"** (the four kinds of member as small stills, Student / Parent / Teacher / School, and a Join now button) beside **"Already a member? Sign in"** (e-mail, password, forgot password). A tile opens the create form with that kind already chosen (`?mode=create&kind=parent`); on a phone the two doors sit behind a Sign in / Join now switch, one at a time. The logo section is gone: the big crest and the extra copy were removed and the site nav is the only mark. Every switch is a plain link, so the page works without JavaScript; the forms and server actions (`app/account/actions.ts`, `app/admin/actions.ts`) are unchanged, `SignUpForm` only gained an `initialKind` prop.
  - **Checked:** lint 0 errors, typecheck clean; 1440 and 390 captures in `docs/qa/accounts/`; the create form with kind preselected, a mismatched password refused by the server action ("The two passwords do not match."), keyboard tab stops with visible focus; no console errors. The database layer: `supabase/tests/run.sh` on a throwaway Postgres 18 cluster, **214 passed, 0 failed**, including the 30 member-account tests (sign-up trigger creates the member row, kinds, RLS, teachers and schools pending until reviewed, members cannot promote themselves).
  - **Not done / needs the owner:** the member-accounts migration `supabase/migrations/20261028000900_member_accounts.sql` is **not applied to any live project** (its own header says apply only with owner approval; the Supabase connector in this session has no permission on the project, and this machine could not reach Supabase from the shell). Until it is applied, a visitor can still create a plain Supabase Auth user but the `member_accounts` row, the kind and the `/account` page will not work. **No real registration or login was run against a hosted database**; those need the migration applied, then one test sign-up and e-mail confirmation on a preview. Also check which Supabase project the site points at: `.env.local` names a project whose reference differs from `tgwadczrfbljnepoaqtb` in `PRODUCTION_READINESS.md`.

## Session 28 Oct 2026 · Crisis & Cure drag-to-compare: breath, haptics, text alternative (branch `feature/marwari-film-world`)
Client brief section 6. **Audit first:** the slider already existed (`components/sections/shared/CompareSlider.tsx`, used by the home `CrisisCure` and `/why` `BigSlider`, with the stills `whyCrisis` and `whyCure` already in `lib/content/media.ts`). I extended that component in place; nothing was duplicated and `WhyScenes.tsx` (other sessions' uncommitted edits) was not touched. **No image was generated and none is needed:** `whyCrisis` (a boy hunched over a glowing phone in a dark room) and `whyCure` (a cadet sitting tall on a Marwari at golden hour) fit the brief. No placeholder, no owner action for images.
- **Slider** (`CompareSlider.tsx`): crisis left, cure right. The handle is a gold hairline with a small round grip (the button itself, so the site's standard focus ring wraps it); the old 56 px frosted circle and the on-photo "Haptics" button are gone. `role="slider"` with `aria-valuemin/max/now`, `aria-valuetext` ("70% The crisis, 30% The cure", the earlier text had the sides the wrong way round), and an `sr-only` description of what each side shows (the stills' alt text) wired by `aria-describedby`; the photographs are `aria-hidden` so they are not read twice. Keys: left/right 5, Page Up/Down 10, Home/End; up/down are left to the page so keyboard users are not trapped. Labels sit at the foot on a held shade and fade out as the handle covers them; the cure label is ivory with a gold rule (antique gold alone measured 3.9:1 on the golden-hour field, ivory 7.8:1). Touch target 52 x 76 px.
- **Gestures:** the track is `touch-action: pan-y` and the wheel is never captured. A mouse or pen press grabs at once; a touch waits for 8 px of mainly horizontal travel, so a vertical swipe that starts on the slider scrolls the page and leaves the handle where it was. (Found and fixed on the way: a touch is implicitly captured by the child it lands on, so retargeting capture made a bubbling `lostpointercapture` end the drag after about 4 percent.)
- **Breath** (`lib/audio/breath.ts`, new; WebAudio, no audio files): looped brown noise through a 170 Hz low-pass (chest), a soft 450 Hz air band (nostrils) and a 64 Hz sine (weight), under an asymmetric inhale/exhale envelope of 3.6 s. Master gain ceiling 0.05 (about -26 dBFS), always ramped (fade in time constant 0.12 s, out 0.25 s), parked (`suspend`) after the fade. It follows the drag (a floor while held, rising with pointer speed). **Gating:** `soundReady()` (Sound toggle on, a gesture, tab visible, no unmuted film) and not reduced motion; started only from a trusted pointerdown/keydown (`engage()`), never on load; Sound switched off mid-breath, a hidden tab or a released pointer fade it out. `lib/audio/engine.ts` gained `unlockSoundFromGesture()` because the page-wide unlock listener runs after the slider's own handler. The older file-based `breath` cue on the home slider (an mp3 on crossing the middle) was removed from `CrisisCure.tsx` so the two do not double up; the `breath` effect in `engine.ts` is still used elsewhere.
- **Haptics** (`lib/sensory.ts`, new): `navigator.vibrate` only where it exists, only after the page has had a user activation, only while the Sound toggle is on (that toggle is the one "no effects" switch; the Vibration API has no site toggle of its own), never under reduced motion, 6 ms per 10 percent notch and 12 ms at the middle, capped at 20 ms, rate limited to one per 70 ms. `prefersReducedMotion()` fails closed.
- **`whyCure` focus** set to `32% 50%` in the manifest: at 390 px the centre crop showed only the horse's head and lost the rider, the point of the "cure" side. No effect on wide frames.
- **Claims:** no health claim added. Visible words are the existing "The crisis / The cure" and "Digital crisis / Sovereign cure"; the descriptions are the stills' own alt text. None of the five "No" rows appears.
- **Tests:** `tests/crisis-cure-sensory.test.mjs`, 9 tests against the real modules and a fake browser: no AudioContext is created before a gesture, with Sound off, under reduced motion, or while an unmuted film plays; with all conditions met it fades in under the ceiling, fades out to 0 and parks; switching Sound off mid-breath fades at once; haptics are capped, and off for reduced motion, Sound off, no prior activation, no API. Mutation check: with the gate forced open, 5 of those tests fail. `npm test` 122 pass, `npm run lint` 0 errors (20 warnings, none in these files), `npm run typecheck` clean.
- **Measured in Chromium** (dev server, `docs/qa/crisis-cure/`): Sound on, mouse drag 50 to 90 percent: 1 AudioContext, `running`, highest master target 0.0253 (ceiling 0.05), 4 vibrations of 6 ms, context `suspended` and last target 0 after release. Sound off: 0 contexts, 0 vibrations. Reduced motion with Sound on: 0 and 0 (the slider still moved to 90). Touch (CDP touch events, 390 px): a horizontal drag 50 to 26 to 76 moved the handle and not the page; a vertical swipe starting on the slider scrolled the page 4593 to 4803 px and left the handle at 76. Wheel over the slider scrolled the page (4129 to 4790) and left the value at 50. Keyboard: all keys as above, focus ring visible on the grip. Screenshots at three handle positions, 1440 and 390, on `/why` and the home page; the fixed nav is clear above the slider at 1440.
- **Not verified / approximate:** I could not listen: the level is computed and the signal chain tested, but how the breath *sounds* needs a human ear (headphones; a phone speaker cannot reproduce much below 150 Hz, so on a phone it is mostly the airy part). On touch the first drag after load may be silent, because touch activation arrives on release; the cue is armed on touch-down and works from the second drag. iOS Safari has no `navigator.vibrate`, so haptics are Android-only; Safari and a real phone were not tested (touch was emulated); no screen reader was run; `next build` not run (the dev server holds `.next`).

## Session 28 Oct 2026 · India sculpture on /schools (branch `feature/marwari-film-world`)

- **A lit relief model of India** between the Hyderabad section and the Pan-India list (`#sculpture`): real SRTM-derived terrain at 12×, the Survey of
  India projection, India's outline from Natural Earth (India point of view), 49 river lines on the surface (the six rivers the brief names among them), a dark calm sea,
  a warm key light with cast shadows, drag to turn, pinch / Ctrl-wheel / buttons to zoom, GSAP fly-to with an editorial card and a line of light.
  Details, budgets, sources and what was checked: `docs/INDIA_MAP.md`.
- **Eight markers, no campuses**: the six target circuits (prospects, from `network`) and two heritage places (Marwar, Jaipur). Each card says what the marker is not.
  One statement is not already on the site (the 61st Cavalry is stationed at Jaipur); the owner should confirm it.
- Data is built once by `scripts/build-india-map.py` (about 40 s) into `public/data/india-sculpture/`: desktop mesh 190k triangles / 1.34 MB gzip, phone mesh 67k / 0.48 MB.
- Measured: 60 Hz in a camera move (median 16.6 ms, p95 18.1), 8 draw calls; `tests/india-map.test.mjs` passes (markers equal an independent Lambert conformal conic).
- Fallbacks: poster plus a card list without WebGL; reduced motion moves in one step with the river light off; the wheel never traps page scroll.
- **Not done / not measured**: `next build` (dev server holds `.next`, disk under 400 MB free), the production chunk size, a real phone. The hero map (`India3DMap`) is untouched.
  The Mahanadi is not in the river dataset. `app/schools/page.tsx` carries my two lines; another session's commit `48b109a` had already swept them in before these files were committed.

- [x] **Session 28 Oct 2026 · The Science of the Stride, `/stride` (owner request: an independent cinematic study of how a horse's walk moves the rider).** Branch `feature/marwari-film-world`; local commit, not pushed. Full note: `docs/STRIDE_REPORT.md`; QA scripts `tools/qa-stride/`; captures and numbers `docs/qa/stride/`. **The two reference screenshots in the brief were not attached**; designed from the text and the site's design system.
  - **What.** New route `/stride` (linked from `/science` and the sitemap only). One pinned R3F canvas behind the page: opening ("A hundred steps. A minute."), three beats (four beats, the moving back, a seat that follows) steering the camera, then the laboratory: play / pause, ¼× ½× 1×, frame stepping, stride timeline (hooves on the ground), graph (horse's back at the saddle against the rider's pelvis, five movements, units on every axis, "Illustrative: derived from the animation, not measured."), views (horse and rider / horse / rider / skeleton), five cameras plus drag-orbit, six hotspots (spine, pelvis, shoulder, hindquarters, rider pelvis, hoof and ground) with ledger-safe text and live numbers. Reuses `anatomy-exhibit.glb` (horse, rig, Walk clip, anchors), `cadet-rider.glb` and `components/3d/marwari*.ts`; no new dependency. `lib/stride/` is the engine (clock, rig, analysis, plant), `components/stride/` the page.
  - **Audit of the Walk.** Credible four-beat lateral walk (left hind, left fore, right hind, right fore at 0 / 25 / 50 / 75 %, 2 to 3 hooves down at every sample), but: the authored cadence is 75 strides a minute (150 seat cycles a minute in the channels that repeat twice a stride), the trunk does not bob (`Body.position` is constant; the seat moves 3 mm up and down, 14 mm sideways, 9 mm fore and aft, 2.4° of tilt), and a point of each planted hoof drifts 3 to 9 cm across the ground (hoof mesh).
  - **Decisions.** (1) Retimed to 1.2 s a stride so the seat runs **100 a minute** (the ledger's "about a hundred"); said on the page. (2) A stateless stance hold (`lib/stride/plant.ts`, the CCD of `footlock.ts` as a function of phase, `footlock.ts` untouched): drift 0.4 to 0.8 cm and at most 13 cm/s over the planted period, against 3.0 to 8.7 cm and 2 m/s as authored; joints change by at most 0.5 to 4° except the fetlocks (up to 28°); nothing passes 180°. (3) The rider has no animation of its own: it rides four skinned coat vertices, the pelvis follows through a soft-seat model (5 Hz, 0.7: gain 0.996, 46 ms), torso keeps 55 / 34 / 20 / 12 % of the tilt: a modelling choice, said on the page. GSAP not used (a second ticker); one clock, one loop.
  - **Checked** (own headless Chrome, M2 Metal, dev server): `interact.mjs` 35 / 35 (playback measured 50.00 / 25.00 / 12.50 strides a minute; frame steps, keys, scrubbing; graph curves equal the live saddle and pelvis bone in the scene to 0.0000 mm; views, cameras, six hotspots, Escape, wheel over the canvas scrolls the page); `reduced.mjs` (nothing sticky, still pose, byte-identical captures, Play works); `a11y.mjs` (no overflow at 1440 and 390, nothing in the top 80 px, focus ring on all 33 / 34 stops, phone tap and swipe); `perf.mjs`: 1.4 ms CPU a frame, 9.4 ms no-vsync GPU-waited at 1440x900 @2x, 49 draw calls, 0 frames while paused or off screen. `npm run lint` 0 errors, `npm run typecheck` clean, `npm test` 132 / 132 (8 new). Reduced motion and no-WebGL layouts captured.
  - **Not verified.** A phone, Safari, Firefox; `next build` (the dev server holds `.next`; a clean worktree of this branch does not build for reasons outside /stride: `app/legend/page.tsx` has an `import` inside `export const metadata`, `CampusScene.tsx` needs `../scene-kit` and the untracked `components/3d/ErrorBoundary.tsx`); frame rate on integrated or mobile GPUs; a screen reader. The tail strands look dithered on a light floor at 1x (alpha to coverage in the site's hair shader). The Walk is authored, not motion capture: nothing here is a measurement of a horse.

## Session 28 Oct 2026 · Unveiling openings and the studio plate (branch `feature/marwari-film-world`)

- **Unveiling** at the top of `/anatomy`, `/curriculum` and `/parents`: a white marble statue, then the lantern carried over it turns it into the living stallion, then the
  lit horse holds the frame and the page follows. Higgsfield stills (a statue and its living twin per page, each with a neural depth map), the relighting shader drawn over the
  photographs so the stone stays white and the coat keeps its rim light; scroll, pointer, finger or arrow keys steer the lantern. Components: `Unveiling.tsx`, `lib/content/unveiling.ts`.
- **Instrument plate**: the 3D living horse is back on `/anatomy` (full mode keeps its four-layer panel). Side-on framing with a slow ±15° turn, fitted to any plate shape, a low-key
  studio with two edge lights, a warm backdrop, and a mirrored glossy floor on the high device tier only (`components/3d/studio-floor.ts`). Phones get a 4:5 plate.
- Measured: unveiling scroll 241 frames, median 16.7 ms, p95 17.8 ms; plate 61 frames a second with the mirror on. Screenshots and limits: `docs/UNVEILING_AND_PLATE.md`, `docs/qa/unveiling-and-plate/`.
- **Not done / not measured**: `next build`, a real phone. The tail still reads as a stiff plank from some side angles. Depends on `components/3d/relight/*` and `ErrorBoundary.tsx`
  (another session's, committed with this work so the pages build).

- [x] **Session 24 Oct 2026 · Final completion pass** (branch `session/2026-10-24-final-completion`, pushed to GitHub with
  a draft pull request #1; CI `verify`, `database`, `e2e` green on the code head). What changed and what is still open:
  - **Shipped to GitHub and previewed on Vercel** (two commits built and checked against the real database).
  - **Fonts:** `Inter` and `DM Mono` were hard-coded in the home anatomy labels and in two canvas textures; they now
    follow the role tokens (`--font-sans`, `--font-mono`).
  - **Media payload:** the eight new stills were 7.2–8.0 MB PNG masters each (60.8 MB); they are requested through the
    image provider's resizer as WebP (0.2–0.8 MB each, about 3.5 MB in all; `cdnOnly()` in `lib/content/media.ts`, with
    a test). Permanent fix still open: run `sh scripts/fetch-media.sh` on the Mac, commit the eight WebPs, switch
    `cdnOnly(...)` to `m(...)`.
  - **Launch plan and decisions:** `docs/LAUNCH_INSTRUCTIONS.md` (five separate approvals, gates G1–G16, undo table) and
    `docs/BUSINESS_LEGAL_REVIEW.md` (D1–D12, nothing invented). First production deployment is to be kept private by
    setting Vercel Deployment Protection to "All Deployments" before the merge (S17).
  - **Security:** findings S15–S18 added; live read-only evidence for hardening 001200 (clean) and for the seed accounts
    and pasted keys; nothing live was changed in this pass.
  - **Verified on the final code:** lint 0 errors, typecheck, 85/85 unit tests, build, 19/19 browser smoke, 176 + 179 + 12
    SQL checks, `npm audit` 0, plus a 240-run route × width matrix and a WCAG 2.2 target-size check (0 failures).
    One minor defect found and left open: the embedded `royal` hub thumbnail in `CitadelConfigurator.tsx` is damaged.
  - **Documents refreshed:** `PRODUCTION_READINESS.md` (re-scored: 82.5 %, verdict "not yet"), `docs/TEST_RESULTS.md`,
    `docs/SECURITY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/DATABASE_ARCHITECTURE.md`,
    `docs/MOBILE_BACKEND_CONTRACTS.md` (readiness verdict), `docs/WEBSITE_HANDOVER.md`, `docs/DEPLOYMENT_RUNBOOK.md`.
  - **Waiting for the owner:** the staff account (so the admin console can be tested), approvals for 001200, the seed
    accounts, QA data clean-up, key rotation, plans, domain and indexing; the media download; branch protection;
    revoking the temporary GitHub token. Exact list: `PRODUCTION_READINESS.md` §5.

- [x] **24 Oct 2026, evening · Public launch on the vercel.app address.** The owner approved ("Make it public on the
  vercel.app address"); pull request #1 was marked ready and merged into `main` at 19:25 UTC (merge commit `b76131b`,
  owner's signed-in browser session, no token). Vercel built production; it is public at `https://project-t9r95.vercel.app`.
  Checked: 34 routes 200, database up, robots `Disallow: /`, models and hero video served, security headers (record:
  `docs/LAUNCH_INSTRUCTIONS.md` §3, `docs/TEST_RESULTS.md` §3a). Not done: custom domain and DNS, Resend domain,
  indexing, payments, analytics, a live enquiry test, staff sign-in. Open and approved in principle: move the images,
  video, audio and 3D models to Supabase Storage after the owner upgrades to Supabase Pro.

- [x] **25 Oct 2026 · Media on Supabase Storage: built, tested, switched OFF** (branch `feat/media-on-supabase`, on top of
  the launch documents). The owner chose to move the pictures, 3D models, video and audio to Supabase after upgrading to
  Pro. Everything that does not need the owner's own accounts is done; nothing exists in Supabase yet and the live site is
  unchanged.
  - **One switch:** `NEXT_PUBLIC_MEDIA_BASE_URL` (build-time, public). `asset()` (`lib/content/asset.ts`) wraps every path to
    `/images`, `/media`, `/models`, `/video` and `/audio` (32 component and library files, plus `mediaSrc()`); unset = today's
    behaviour, an invalid value is ignored. The security policy and `images.remotePatterns` learn the bucket's origin;
    `AsciiRipple` sets `crossOrigin`. Undo: delete the variable and redeploy (the files stay in `public/`).
  - **Guards and tests:** `asset-guard` fails if a media path skips `asset()`; `media-manifest` pins the 185-file list
    (118.1 MB; names valid for Storage; nothing over 50 MB; every address the site can build is listed); `upload-media`
    runs the owner's tool end to end against a stand-in Storage. 133 unit tests pass, typecheck passes, lint 0 errors
    (the same 8 warnings as before).
  - **Owner's upload tool:** `scripts/upload-media.mjs` + `scripts/media-manifest.json`, with a double-click launcher and a
    README in `output/media-upload/`. Creates the public bucket `website-media`, uploads only what is missing, checks size,
    type, CORS, cache and Range, prints the variable. Never deletes. The secret key stays on the owner's Mac.
  - **Proof:** `scripts/e2e-media.mjs` crawled 54 page views (38 pages) with the switch off and on, against a stand-in
    bucket: the same 123 files, 0 errors, nothing served from the site when on; 21 of 26 first-screen screenshot pairs
    without a visible difference (the other five: video frame, rotating sphere, navigation caught mid-slide). Heaviest page
    view 24.0 MB (home, laptop), middle one 4.1 MB. Limits (stand-in, 62 files never asked for, software 3D) are in
    `docs/MEDIA_HOSTING.md` §11.
  - **Waiting for the owner:** the code is only on this branch (no GitHub write path yet), and Vercel builds from `main`, so
    first it must be pushed and merged (`docs/MEDIA_HOSTING.md` §0; the merge is the owner's approval). Then: upgrade
    Supabase to Pro (approval block §3), double-click `upload-media.command`, and add the variable in Vercel and redeploy
    (or say "go" and I do the Vercel step).

## Session 28 Oct 2026 · The India sculpture is the /schools hero (branch `feature/marwari-film-world`)

- **Owner chose "swap hero"**: `SchoolsTitle` now shows the lit relief model of India as the first screen (it fills the stage under the fixed navigation and keeps 96 px / 76 px
  clear of it, 76 px clear of the controls). The old Earth-to-India map (`India3DMap`) and its textures are unused now but left in place. The duplicate section lower on the
  page (`IndiaNetworkMap`) is removed. "28 Hubs Mapped" became "6 circuits mapped": nothing in the data supports 28.
- Hero behaviour: a plain wheel always scrolls the page (zoom is Ctrl/⌘ + wheel, pinch, buttons or keys); a card beside the map on desktop, a bottom sheet and a row of chips on a phone;
  focus moves into the card and Esc returns it; two posters (wide, tall) as first paint and for devices without WebGL, with the places listed along the bottom.
- **Fixed on the way**: the Godavari delta coast showed dark, self-crossing wall fins (a 7.5 km chamfer folding over a 3 km coastline, and the sea counting as "not India" so walls
  flickered between two tints: 498 owner changes along the walls, now 26). Coast closed and opened at 6.4 / 3.2 km, wall directions smoothed, bevel 0.022; tests added.
- Measured on the hero: 150 frames in a camera move, median 16.7 ms, p95 17.6 ms (60 Hz); 8 draw calls, 380k triangles (140k on the phone profile); drag, zoom and terrain-clearance limits hold.
- `npm run build` now run on the whole branch: passes. Lint 0 errors; `tests/india-map.test.mjs` 11 pass. Details: `docs/INDIA_MAP.md`, screenshots in `docs/qa/india-sculpture/`.
- Not measured: a real phone, the production JavaScript size of the page.

## Session 28 Oct 2026 · Owner's overhaul: tail, openings moved, Science, campus, Covenant, hero (branch `feature/marwari-film-world`)
One long owner message (with screenshots). Where it was ambiguous I took the reading below; each is a small, reversible edit.
- **Tail and hair** (`components/3d/marwari-hair.ts`, shared by the home film, the stride study, the Instrument plate and, after `node scripts/build-anatomy-vendor.mjs`, the anatomy exhibit): the tail was a flat see-through curtain of fine stripes that hung rigid. Now the root bone's own motion (pelvis bob on the spot, travel across the ground) drives a damped spring in the horse's frame: the hair trails behind, overshoots and swings on at a turn, lifts and streams back with speed; each ribbon fans by its own seed so the sheet reads as a bundle; a wave runs root to tip. Ribbons butt together on the tail (no bright line between neighbours), strand tones are calmer (they aliased into a barcode), coverage is 97 %. `hair.flow` scales it (0.8 on the film, which also has bone springs; 0 under reduced motion). Mane gets 35 % of it. Judged from stills of the village chapter (standing, then turning) and four frames of the stride study; **not** watched as video, not measured for cost.
- **"Stone, lantern, light" opening** was on `/anatomy`, `/curriculum` and `/parents`, at the top. Now only on `/anatomy` (the Instrument), after five sections, in the slot of the earlier marble relight study (same stallion, so it no longer repeats). `unveilings.curriculum` and `.parents` data and their images are left in place, unused.
- **`/science`**: the flat 2D plates (the brain/spine/muscle/heart panel, and the "a hundred steps a minute" photograph) are replaced by their 3D recreations: `DualBody` (rider and horse with brain, heart, spine; the anatomy exhibit) then the full `StrideExperience` (the `/stride` laboratory, embedded; its opening uses an h2 so the page keeps one h1). The "see the movement" link block is gone (it is the page now). **Removed from the home page too (owner confirmed):** `<Matrix />` is out of `app/page.tsx`, so "Now, the proof." goes straight into Crisis & Cure; `Matrix.tsx` stays in the repo, unused (its only other user is the unused `SystemsConsole` export in `ScienceScenes.tsx`).
- **`/fleet` Covenant**: the 3D cadet-and-stallion scene (it looked like a toy figure) no longer opens the page. `CovenantFrames` (new) sits after the coat registry: four Higgsfield close shots (stillness, the eye, the touch, one breath), each held about a screen with a slow push-in, one line apiece, a rail of four hairlines, a thin dust drift; reduced motion stacks the four stills. `FleetCovenantScene` and its canvas are unused, not deleted.
- **`/schools`**: removed from `CitadelConfigurator` the 3D hero ("Your campus becomes a citadel" with its tray), the tier cards, and the "System architecture, 7 implementation layers / design lineage / Production note: Blender GLB + R3F + GSAP" block (internal notes that were public). Kept: the tuition-return simulator ("Run the numbers") and the draft-MOU form (1409 lines to 379). The campus is now shown once, by `CampusExperience`, which gained `CampusPhoto`: one Higgsfield still per tier under the model (cross-fades), captioned "Illustration, placeholder art". The glitched Signature Hub thumbnail went with the old tray. Unused, not deleted: `citadel/CitadelScene.tsx`, `CitadelSitePlanCanvas.tsx`, `CitadelHubImage.tsx`, `ScenePoster.tsx`.
- **`/why` Field Communion**: the black-and-white man-and-horse photograph is replaced (`bondField` key) by a colour still, a cadet and a bay Marwari forehead to forehead. The old `public/images/bond-field-horizontal.*` files are no longer shown anywhere (an unused gallery component still names them).
- **Home hero**: the film now fills the first screen (100 svh). It is a 2.5:1 title-card film inside 16:9 files with black bars baked in, and its title cards run across 71 % of its width, so it cannot be cropped to a 16:10 screen without cutting words. The frame is 128 % of the screen width (title cards whole, "MARWARS" just fits), its soft top and bottom dissolve into the dark. On a phone it is a band across the middle of a dark stage with the dust still behind. New `HeroOpening` (pure CSS, from the first paint, about 3.4 s, no clicks blocked, off under reduced motion): the screen starts dark, two layers of the dust stills roll across and thin, a warm bloom, and the film is there. Controls moved onto the foot of the screen, nothing in the top 80 px. It replays on every arrival at the home page (also when navigating back to it).
- **Higgsfield** (`cinematic_studio_2_5`, 2K, 2 credits each, 18 spent of 454; the owner asked for new images): nine generated, seven used (`covenant-stillness`, `-eye`, `-touch`, `-profile` (side bars cropped), `bond-field-cadet`, `hub-standard`, `hub-signature`, `hub-royal`); two not used: a "wide walk" whose cadet came out in a colonial pith helmet and khaki (not the BSAH uniform), and a first "royal pavilion" that came out as a timber barn (reused as the Signature Hub, which it fits). WebPs are shipped, PNG masters are git-ignored, `scripts/fetch-media.sh` has the new lines (with the crop for `covenant-profile`), `scripts/media-manifest.json` regenerated. All are AI placeholder art.
- **Checked** (dev server, Playwright Chromium, 1440 and 390): hero opening frames at 0.6, 1.5 and 2.6 s and the steady state; `/fleet` first screen without the old scene, covenant frames desktop and phone, reduced motion (4 stacked figures, not pinned); `/schools` section list (no dev notes, one campus section) and the tier photo; `/science` 3D sections and one h1; `/anatomy` unveiling in the middle and `/curriculum`, `/parents` without it; `/why` new image; reduced motion on the home hero (video paused, dust off). `npm run lint` 0 errors (21 warnings, none in these files), `npm run typecheck` clean, `npm test` 188 pass. Captures: `docs/qa/overhaul-28oct/`.
- **Not verified:** the tail motion as a moving picture or at a gallop (the home film trots; the stride lab walks on the spot); a real GPU, phone, Safari or Firefox; the hero over a slow network; `next build` (the dev server holds `.next`); keyboard focus on the new hero controls beyond their being real buttons. The 7 owner-facing pieces above are my reading of an ambiguous brief: please look at `/science`, `/fleet` and the home opening first.

## Session 28 Oct 2026 · "Bronze and Time" on the home page (branch `feature/marwari-film-world`)
The owner pasted a spec for a one-page cinematic ("Laocoön — Bronze and Time": a glowing bronze horse on a black stage, a camera that circles it once as you scroll, forge sparks, a liquid-bronze wave that turns from bronze to sapphire, titles that rise letter by letter, four chapters, a five-line grid with drifting dots, a double-ring cursor) and asked to clone it and put it where it suits best.
- **Where:** the home page, between the first-bond editorial (`FirstRideEditorial`) and the anatomy plate (`Instrument`) in `app/page.tsx`. It closes the "hook" zone with the lineage turned into metal, it is one of the site's deliberate dark scenes, and the next section is the anatomy plate of the same Marwari (the model is already in the browser cache by then). Pinned track: 520 vh on a laptop, 440 vh on a phone (the reference uses 900 vh; the home page is long already).
- **Kept from the reference:** the wave shader line for line; the camera orbit (one turn, radius 4.2 down to 3.6 and back, rising in the middle); key spotlight, cold rim, faint warm fill, ACES, fog; 450 sparks (60 % orange, 40 % icy blue) that speed up and swirl with scroll speed; scroll easing (0.025 per frame at 60 Hz, now frame-rate independent); letter-by-letter titles (0.035 s apart, lift and unblur); chapter windows at 28-40 %, 56-68 %, 84-105 %; the 25 vw column grid, five rules, drifting dots, the "stories" bar; the chapter index; the double-ring cursor (fine pointers only).
- **Not taken:** the third-party model and image (api.getlayers.ai) and the fonts. The statue is the academy's own rigged Marwari (`marwari-hero.glb`, or its mobile file on low-quality devices), frozen at one instant of its Walk clip (`statuePose` in `lib/content/bronze.ts`, picked by eye) and cast in a bronze material (mane and tail in solid bronze, held still). Type and colours are the site's tokens (Noto Serif Display two voices, Plus Jakarta Sans). The words are ours and follow the claims ledger (selective breeding in Marwar, the ears, the field-and-rider saying as a belief, the digital Sovereign Passport as it exists). A caption says "Digital bronze: the academy's own 3D Marwari, cast in light. Not a real statue."
- **Changed on purpose:** the statue steps aside for each chapter's text (right, right, left, right, along the camera's own right axis: `sideOffset`; the reference only offsets its first screen); the camera eases along the orbit and not along the chord between two points of it (a jump from the chapter index would otherwise pass through the horse); statue 2.7 units long (not 3.5, or the hooves and ears leave the frame); a soft shade behind every line of text (the metal passes behind it); chapter two's copy sits under its title; on a phone the camera is further back with no sideways step and the text sits under the horse.
- **Fallbacks:** reduced motion, no WebGL 2, a model that fails and a lost context all show the same still page (poster, four chapters stacked, caption; no pinning, no canvas, no cursor). One animation-frame loop owns scene, text, grid and cursor; it stops when the stage is off screen or the tab is hidden; adaptive pixel ratio (never below 1); pixel ratio cap 2 (1.5 on low-quality devices), 450 sparks (260), shadow map 2048 (1024); the engine and `three` load only when the section is within one screen of the viewport. A plain wheel or swipe always scrolls the page (`touch-action: pan-y`, no wheel handler). Keyboard: the chapter index is real buttons; focusing the last chapter's links brings that chapter on screen; focus rings are 2 px gold.
- **Files:** `lib/bronze/choreography.ts` (pure numbers), `lib/bronze/shaders.ts`, `lib/bronze/engine.ts` (the WebGL half), `lib/content/bronze.ts` (words and pose), `components/sections/home/BronzeAndTime.tsx` and `.module.css`, `app/page.tsx` (one import, one line), `tests/bronze.test.mjs` (12 tests: chapter windows, bar, dots, framing, orbit, camera never near the statue, statue beside the text, easing, shader contract, copy against the claims ledger).
- **Checked** (dev server, headless Chromium with software GL, 1440 x 900 and 390 x 844): the four chapters, frames between them, the section's top and bottom edges, the site header coming back over the stage (index and caption clear of the top 80 px), reduced motion and no-WebGL fallbacks, a real wheel over the canvas scrolls the page, the chapter index lands on its chapter (within 60 px), tab order and focus rings, a chapter jump caught mid-flight, no console errors. `npm run lint` 0 errors (22 warnings, none in these files), `npm run typecheck` clean, `npm test` 200 pass (12 new), `npm run build` passes (a clean worktree of the committed base plus these files, since the dev server holds `.next`: compiled, 65 of 65 pages, `/` still static). Captures: `docs/qa/bronze/`.
- **Not verified:** frame rate or drawing cost on a real GPU (software GL ran at 2-6 frames per second, so nothing about speed was measured, including the adaptive pixel ratio); a real phone or touch; Safari and Firefox; the cursor on hybrid devices; a screen reader pass; the look on wide-gamut screens. The pose, the tail (a flat ribbon with the hair shader's strands still) and the lighting were judged from stills. A different statue model would need `castBronze` in `lib/bronze/engine.ts` adapted (it knows the Marwari's three material names).
- **CI follow-up (29 Oct 2026, PR #5):** `verify` had been red since `bca4ed5` (pushed earlier by another session) and `e2e` went red when the push of this section also carried the owner's overhaul commit `e445a44`. Neither failure came from this section (lint, typecheck, the production build and the 39-route sweep, which includes `/`, passed in CI); both came from older commits on the branch.
  - `verify`: `scripts/media-manifest.json` had been regenerated (`bca4ed5`) on a Mac that has the git-ignored `public/media/hero-loop.mp4`, so it listed a 10.4 MB file that a clean checkout does not have; the test "the committed list of files matches public/ and the code" failed there only. The tool now never lists a video straight inside `/media` (`localOnly` in `scripts/lib/media-refs.mjs`; `.gitignore` and `.vercelignore` already keep those out), so the list is the same on every computer. 214 files, 124.8 MB again; tests added for it. Checked with the file present (this Mac) and in a clean checkout (no file, as in CI).
  - `e2e`: the hero-film check still described the old scope-ratio frame with a control bar under it; the owner's overhaul (`e445a44`) made the film fill the first screen. The check now asserts the new layout at 360, 390, 430 and 1440: the section fills the screen, the frame is 1.28 screens wide (1.3 on a phone), centred, in the film's 1606:900 shape, with its soft mask, dust around the band on a phone, controls on the foot of the screen and nothing to press in the top 80 px.
  - Not reached by CI before: `npm audit --omit=dev --audit-level=high` (the step after the unit tests): 0 vulnerabilities.

## Session 29 Oct 2026 · The 3D riding kit is back on `/safety` (The Shield)
- **Asked (owner):** "also re store the equipment page equipment 3d models in shield model". Read as: the 3D riding kit that sat on `/safety` ("The Shield") until the 24 Oct "equipment only on `/equipment`" cleanup (the section left the page in `b880da6`) goes back there. Evidence: `18c9c02` still had it on `/safety`; the home Shield section already got its own riding-kit stage in `e546f3c`; `/safety` was the one Shield with none.
- **Done:** `app/safety/page.tsx` renders `<HorseEquipmentSection />` again, between `SafetyKineticStage` and `NumberWall` (its old place): the "Horse shoes and equipment" head, the 3D stage and the four-card grid. One import and one line. `HorseEquipmentSection` and `RidingGearStage` are untouched, so `/equipment` and the home Shield stage look as before. The kit now shows on three pages: the home Shield (stage with its own copy), `/safety` (full section) and `/equipment`.
- **Checked** (dev server, headless Chromium with software GL, 1440 x 900 and 390 x 844): the stage draws the model (`/models/riding-gear-draco.glb`, 200), the four cards reveal, no horizontal overflow, no console errors, the dark section meets the charcoal stage above and the ivory record below cleanly, the hex-copy buttons show the global focus ring. `eslint` on the page and `npm run typecheck` pass.
- **Not changed, noticed:** on a phone the stage crops the kit at both sides and the caption sits over the base of the saddle (the camera distance is fixed; same on `/equipment`). The stage keeps auto-rotating under reduced motion. The five single-piece models in `public/models/equipment/` (helmet, saddle, bridle, stirrups, boots) are still not used anywhere; if "models" meant showing those one by one, that is a different change.
- **Production build:** `npm run build` of commit `998aa02` in a clean worktree passes (exit 0, `/safety` prerendered as static).
- **Not verified:** speed on a real GPU, a real phone, reduced motion for this change (the stage is unchanged, it still auto-rotates).

## Session 29 Oct 2026 · Loading weight: the riding kit, Data Saver, phone framing
- **Asked (owner):** "deploy on vercel and running rate limiting and render those 3d models and make load on mobile and desktop videos and mobile smoothly and check and act as senior developer and give the link."
- **Found:** the riding kit (home Shield, `/equipment`, `/safety`) was one AI scan: 1,038,393 vertices, 1,878,476 triangles, 5.2 MB of Draco geometry (the texture is only 0.4 MB). On a phone the cost is decoding it and redrawing it every frame, not only the download. The covenant (`fleet-covenant-draco.glb`, 1.10 M vertices), bond hand (`horse-hand-draco.glb`, 1.10 M) and statue (`statue-mobile.glb`, 0.86 M) are the same kind of scan; **not changed here**.
- **Done:** `public/models/riding-gear-high.glb` (281,766 triangles, 1.4 MB) and `riding-gear-low.glb` (93,902 triangles, 0.8 MB), made with `npx @gltf-transform/cli simplify` (ratio 0.15 / 0.05) then `draco` from `riding-gear-draco.glb`, which is kept, unreferenced and no longer listed as served in the media manifest. `RidingGearStage` uses the low copy when `detectQualityTier()` is "low" (phones, 4 cores or fewer, 4 GB or less) or Data Saver is on. Both URLs carry the model version hash, so they are served immutable. Checked side by side in the stage's own lighting: the BSAH crest and stitching hold at 282 k; 94 k is slightly softer.
- **Measured** (headless Chromium, software GL, so draw speed is not measured): decode at a 6x CPU slowdown 2022 ms (original) -> 337 ms (desktop copy) -> 226 ms (phone copy). Production build, whole page scrolled end to end: `/safety` phone 7.2 MB (kit 0.79 MB), desktop 7.9 MB (kit 1.4 MB); `/equipment` phone 5.2 MB; before, the kit alone was 5.2 MB on every device. Vertex and index buffers drop from about 56 MB to about 10 MB (desktop) and 4 MB (phone), computed from 32 bytes per vertex and 12 per triangle.
- **Data Saver / 2G** (`lib/motion/save-data.ts`): the home film and the footer film stay on their posters, and the 3D module is not prefetched. Home on a phone, end to end: 17.1 MB, or 15.4 MB with Data Saver (the 1.7 MB footer film is not fetched). Chromium only exposes the signal; elsewhere nothing changes.
- **Phone framing:** a stage taller than wide shrinks the kit to the stage's width and raises it a little (`fit` in `RidingGearStage`), so it is no longer cropped at both sides under the caption. Stages at least 1.15 times as wide as tall (desktop, the home panel) are unchanged.
- **Videos:** audited, not rewritten. The home film has separate phone (3.1 MB) and desktop (8.2 MB) sources with `preload="metadata"` and a poster; the footer, ear-biomechanics and legend films use `preload="none"` and play only while visible. `/why` opens on its portal film (5.4 MB, `preload="auto"`), which is its first screen, so eager loading is right there.
- **Rate limiting:** already in the code and unchanged: lead 5 per 10 min, trustee 8 per 15 min, credential lookup 30 per 10 min, login 8 per 15 min, document 12 per 10 min, sign-up 5 per hour, keyed on a salted hash of the first `x-forwarded-for` address (Vercel sets that header itself). Two layers: per-instance memory, and the shared `consume_rate_limit` database function when `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` are set. If that call fails the memory layer alone applies (per serverless instance, so only a speed bump). Covered by `tests/security.test.mjs` and `tests/lead-action.test.mjs` (the sixth lead in ten minutes is refused); all pass. **Not verified:** whether the live Vercel project has those two variables and the migration applied, and there is no edge (Vercel Firewall) rate-limit rule in the repo.
- **Biggest remaining weight:** still images, not models or films. Home on a phone: 11.0 MB of 17.1 MB. `FilmImage` passes `unoptimized` unless `NEXT_PUBLIC_LOCAL_MEDIA` is set, so a production build without it serves the 2752 x 1536 WebP files (400 to 920 KB each) to every phone. Not changed: it decides whether Vercel image optimization is used (cost and quota).
- **Noticed, not changed:** an intermittent hydration warning in `/safety` (dev server) on the opening photograph of `SafetyTitle` (a parallax transform written onto the `<img>` before React finishes hydrating).
- **Checked:** `npm test` 204/204, eslint and `npm run typecheck`, production build of `6acc245` in a clean worktree (exit 0), `npm run test:e2e` 19/19, 390 x 844 and 1440 x 900 screenshots of `/safety` and the home Shield on the dev server.
- **Not verified:** speed on a real GPU or phone, the Vercel preview in a browser (it sits behind Vercel sign-in).

## Session 29 Oct 2026 · Stills as AVIF, and the media library on Supabase Storage (`bsah-media`)

### Stills: an AVIF copy of every shipped still (`5bad8c3`)
- **Asked (owner):** shrink the home page's 11 MB of stills for phones, and say first how it affects Vercel image-optimization usage.
- **Answer given:** not routed through Vercel's resizer. About 19 components already use it for `/images/*`, and every still x width x format would be one more metered transformation (plan allowances not confirmed: no Vercel account access). Resizing was also rejected on quality: the stills fill a tall phone screen with `object-fit: cover`, so a phone needs about 1500 px of picture width, and a smaller file is stretched back up and goes soft.
- **Done:** 65 AVIF copies at the same pixel size next to the WebP files (`public/media/*.avif`, `scripts/make-still-avif.mjs`, quality 55, compared with the WebP at 100% zoom: edges and faces hold, only the finest film grain softens): 31.0 MB of WebP -> 14.6 MB of AVIF. `FilmImage` wraps the image in `<picture className="contents">` with the AVIF source first; browsers without AVIF keep the WebP. A `priority` still is marked `loading="eager"` + `fetchPriority="high"` + `preload: false` so no preload link names the WebP. Static files from this deployment: no image-optimization usage. Not used for remote stills, the PNG masters (`NEXT_PUBLIC_LOCAL_MEDIA`) or the media bucket (`avifTwin` in `lib/content/media.ts`).
- **Measured** (production build, headless Chromium, whole page scrolled end to end): home on a phone 17.1 -> 12.3 MB (images 11.0 -> 6.1 MB); desktop 18.3 -> 13.4 MB. Smoke tests 19/19 (one earlier run timed out in the nav hover test while a Postgres test run shared the machine; rerun on a quiet machine 19/19).
- **Not done:** about 1.7 MB of still weight on the home page is loaded by canvases and masked-text effects that call `mediaSrc()` directly (`CinematicStoryReel`, `WebGLNoiseTransition`, `ViscousLiquidCanvas`, `PegRun`, `MaskedWord`, `AsciiRipple`). They need a loader that feature-detects AVIF.

### Media library on `bsah-media` (`60e87ef` and follow-ups)
- **Asked (owner):** check whether Storage is connected, use the existing project and the `bsah-media` bucket, secure admin uploads for images, videos and GLB, storage policies, retrieval and deletion, media that appears on the site and survives a deployment, nothing existing changed, everything tested and reported. Details and the owner's three steps: `docs/MEDIA_LIBRARY.md`.
- **Found** (read-only, publishable key): the project answers; `bsah-media` exists and is public but no code used it; `website-assets` (older image upload) exists; `website-media` does not; `media_assets` is empty and has **no `bucket` column**, so the migration is not applied; no staff account exists. As an anonymous visitor: upload, list, delete and a `media_assets` insert are all refused.
- **Done:** migration `supabase/live/migrations/20261029001300_bsah_media_library.sql` + rollback + replica tests (`60_`, `61_`; whole replica suite 227 passed, 0 failed on Postgres 18; `run.sh` takes `PG_BIN`); `lib/storage/validate.ts` tells AVIF, MP4, WebM and GLB apart from QuickTime, HEIC, Matroska and glTF 1 by their bytes; `app/admin/library-actions.ts` (prepare a one-time upload link, verify the stored file's first 64 bytes and only then record it, delete file then record), `app/admin/LibraryUploader.tsx`, the Media library section of `/admin/media` (falls back to the old query until the migration is applied), the public `/gallery` (`lib/storage/library-feed.ts`: cached, expired by `updateTag` on every upload and delete; lazy GLB viewer, no autoplay, reduced motion stops the turning).
- **Checked:** 232 unit tests (23 new ones in `tests/media-library.test.mjs` run the real actions against stand-ins: staff check first, wrong contents removed, failed insert removes the file, nothing reaches Storage on bad input); `/gallery` in a browser at 1440 and 390 px against a stand-in Supabase (image, AVIF, WebM, two GLB: no console errors, no sideways scroll, no autoplay, reduced motion); a build against the real project (prerender read, empty state, Content-Security-Policy names the project's origin).
- **Found and fixed while testing:** a rigged GLB (a cadet figure) rendered as two specks, because a plain clone of a skinned mesh keeps the original skeleton and its size was measured unposed. The viewer now clones with `SkeletonUtils` and measures the posed model.
- **`.env.local`** now points at `tgwadczrfbljnepoaqtb` (old paused-project lines kept as comments). Local forms now write to that project.
- **Not verified:** a real upload against the project (needs: migration applied, a `SUPER_ADMIN` account, `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` set in Vercel and a redeploy), Safari and Firefox, a real phone. Nothing was applied to or written in the Supabase project. `/gallery` is not linked from the navigation.

## Session 29 Oct 2026 · Supabase MCP and skills (setup only, uncommitted)
- `.mcp.json` now has the project-scoped `supabase` server for `tgwadczrfbljnepoaqtb` (not authenticated yet: owner runs `claude /mcp`). `npx skills add supabase/agent-skills` installed `supabase` and `supabase-postgres-best-practices` into `.agents/skills/`.
- Found: local `.env.local` points at the paused `hiqowfwptvsndrzayifm`, the docs and dashboard at `tgwadczrfbljnepoaqtb`; the member-accounts migration is in the website-only tree that `DATABASE_ARCHITECTURE.md` forbids applying to the live project. Details and order of work: `docs/supabase-setup.md`.
- Not run: any query or migration against Supabase (no authenticated connection). No application code changed.

## Session 29 Oct 2026 · Staff overview rebuilt as a live dashboard (`/admin`; branch `feature/marwari-film-world`)
Owner: the admin dashboard was very static; rebuild it with the references (a collapsible-sidebar dashboard with key figures, charts, an Add-widget picker) and motion, mobile and desktop, real time. Full note: `docs/ADMIN_DASHBOARD.md`.
- **What changed:** `/admin` is now the overview (four key figures with deltas and sparklines, an area chart of enquiries over time with the previous period dashed and a touch/hover read-out, a live feed, bars by form and source, a status pipeline, busiest weekdays, a tick gauge, latest enquiries, QR captures by hub); the old enquiries list moved to `/admin/enquiries` (an old `/admin?status=new` link is passed on with its filters, after the staff check). Every console page now sits in a new frame (`AdminShell`): a sidebar that collapses to icons, a slide-in menu and sticky bar on a phone (it follows the site nav's hide-on-scroll so it leaves no gap), a light/dark switch (the site's `.tone-dark` scope), sign-out. Widgets: Customise (move earlier/later, remove, as buttons), Add widget (side sheet on a desktop, bottom sheet on a phone), restore default; saved per browser. 7/30/90-day switch is instant (computed in the browser). Motion: counting figures, drawn lines, growing bars, staggered cards, new feed rows that slide in and glow; all off under reduced motion. No new dependency (`lucide-react`, `motion` were installed; the charts are plain SVG).

## Session 30 Oct 2026 · The ink-horse opening and the running-horse loader
- **Asked (owner):** use the two ink-horse animations as the cinematic opening, "more than anything", use the other horse as the loading run, keep it fast, and make it easy to undo.
- **Supplied:** two single frames (500 x 281, not animations) and a 15-frame galloping-rider GIF whose fill is printed paper with third-party lettering ("Roku"). Details, switches and the rights note: `docs/OPENING.md`.
- **Opening** (superseded by the last bullet of this section; `components/motion/OpeningFilm.tsx`, home page, first visit of a session, about 5.6 s, skippable): each frame is split into a plate (horse and shadow painted out) and the cut-out horse (3x, edge re-sharpened). The ground slides under a horse that gallops in place with a soft shadow, the stage pushes in, shot 2 dissolves over shot 1, then the line "An 800-year lineage, handed to your child." (the project's big idea; the claims ledger supports 1193 to now) in the site's two voices. Skip button, Escape or a click ends it; focus held on Skip; page behind locked; silent; hidden for reduced motion.
- **Loader**: the silhouette replaces the pixel horse (`SilhouetteRunner`, sprite sheet used as a CSS mask so it is painted in the site's ink; a copy fills from the hooves while loading and completes when the page is ready). Only the GIF's outline is used (traced from the white background inward so white paper inside the horse leaves no holes).
- **Order and speed**: the head script (`lib/opening/boot.ts`, now a plain module the layout imports instead of a client file) requests the pictures on a first visit to `/`; the loader waits until the opening's pictures are decoded, then finishes, and the opening starts when it has gone. About 190 KB in all. If the pictures fail there is no opening. The hero film waits for the opening so none of it plays unseen. A 12 s head timer and a 16 s CSS timer mean nothing can hold the page.
- **Easy to judge and undo**: `?opening` on the home page replays it; `NEXT_PUBLIC_OPENING=off` and `NEXT_PUBLIC_LOADER_HORSE=pixel` switch the two pieces off (redeploy); or `git revert` the one commit. Pictures are regenerated by `scripts/make-opening-assets.mjs` from `scripts/opening-source/`.
- **Checked** (dev server, headless Chromium with software GL): first visit on desktop and a phone, frame by frame; a battery of 13 checks (the opening ends by itself, then flags clear and scroll returns; the same session does not repeat it; `?opening` replays; Escape, the Skip button and a click each end it; Tab stays on Skip; reduced motion and `?noload` show neither; the first visit to `/legend` shows no opening); the opening's own clock ran 5.8 s on the dev server; on a production build the same checks pass except the end time, which a software-rendered browser stretched to 15 s because the home page itself blocks the main thread for up to 9 s at start-up (the blocks are the same with the opening off); 13 new unit tests (the head script run against a stand-in browser in every case) and 259 of 259 overall; lint and typecheck clean.
- **Found, not mine**: an intermittent hydration warning on the home page in the dev server appears just as often with the loader and opening off (`?noload`: 3 of 4 loads each); it points into `HomeTypography > CurtainChapters`.
- **Not verified**: speed on a real phone or GPU (see above), Safari and Firefox, windows other than 1440 x 900 and 390 x 844, and the **rights to the three supplied animations**.
- **Redesigned at the owner's request (30 Oct, later):** one animation only. The two ink pictures, `OpeningFilm`, its hero-film wait and the separate overlay were deleted. The supplied GIF (`public/opening/loader.gif`, unchanged) is the loader as before (reloads and page changes: GIF, plain fade). On the first visit to the home page it is also the opening: the GIF runs, then the camera zooms into the horse (1.3 s) and the website opens out of it (a "zooming" phase of the same loader). Switches (`NEXT_PUBLIC_OPENING=off`, `NEXT_PUBLIC_LOADER_HORSE=pixel`) and `?opening` still work; reduced motion shows no loader. Checked by scrubbing the zoom animations in headless Chromium (frames at 0, 0.45, 0.8, 1.1 s: horse grows into a silhouette, the hero is there as the ivory dissolves). Tests rewritten (`tests/opening.test.mjs`). The GIF's "Roku" lettering and the rights question are unchanged (`docs/OPENING.md`).
- **Real time, honestly:** the open page refreshes through a staff-checked server action every 10 s while the tab is visible (pause when hidden, refresh on return, back-off on errors, never two at once), flags arrivals ("+2 new enquiries since you opened this page"), and says "Live · updated 4 s ago" / "Reconnecting…". It is **not** Supabase Realtime push: that needs a publication migration, the Supabase origin and `wss:` in the CSP, and a browser-side session, none of which can be checked while the project is paused (the doc says how it would plug in). Latency is up to ten seconds.
- **Privacy:** snapshots carry counts and names only: no e-mail, phone, message or payload (a test checks the selected columns and the serialised result); "Export summary" is counts only. A table that fails is named and skipped, never shown as zero.
- **Tests:** `tests/admin-overview.test.mjs`, 14: the IST window arithmetic, deltas, breakdowns, relative time, arrivals, the sample generator, the loader against a stub (exact queries, head-count filters, the 1,500-row cap, failures logged by code only), the refresh action (staff check first, nothing runs when it fails), the old-link redirect and the production 404 of the preview. `npm test` 246 pass, `npm run lint` 0 errors (21 warnings, none in these files), `npm run typecheck` clean.
- **Checked** (dev server, Playwright Chromium; `docs/qa/admin-dashboard/`): the dashboard at 1440, 820 and 390 with no horizontal overflow; the live feed and counters updating from the preview's pretend feed; hydration (found and fixed a Node-versus-browser mismatch in the gauge's trigonometry; a clean console now); Customise, Add widget (focus inside, Esc closes, selection persists across a reload), dark theme, collapsed sidebar, the phone menu, a list and a wide table inside the frame; reduced motion (figures final at once, no glow, no pulse); visible focus rings. Preview: `/dev/admin-dashboard` and `/dev/admin-dashboard/list` (invented SAMPLE data, 404 in production).
- **Not verified:** anything against the live project (a signed-in staff account on a deployment: the five live checks are at the end of `docs/ADMIN_DASHBOARD.md`); the other console pages' own content inside the frame beyond the sample list (they are unchanged apart from the wrapper and the moved route); a real phone; Safari; `next build` (the dev server holds `.next`).
- [x] **31 Oct 2026 · Ecosystem pass (owner's request): crest, chapters menu, Command and Fleet heroes, galleries, console shell.**
  - Logo: the supplied black-horse crest replaces the cream-horse crest everywhere (background removed, nothing redrawn): `public/brand/bsah-logo*.webp`, favicon, icons, share image. Footer seals are now medium (80–96 px); the STPCI seal also stands beside the sanction line on `/tournaments`.
  - Console: no public nav or footer on `/admin/*` or `/dev/admin-dashboard` (`isConsolePath` in `lib/content/site.ts`, a render decision, not CSS). `AdminShell` has its own App1-style header (crest, "Welcome back", section, new enquiries, view site, initial); sign-in and reset get a minimal `EntryHeader`. Data and auth untouched.
  - `/command` is renamed "The Command" (reel 14, nav, footer, schools CTA) and opens on the Spline robot, full screen on the dark band under the raking light (`CommandHero`); the robot left `/science` (`RobotScene` deleted).
  - `/fleet` opens on the rigged Marwari with the glass cloak (`LastExhibit variant="hero"`); the stable still is gone, the h1 sits in the details band below.
  - Reels menu: one chapter list on parchment (number, rule, title, act), the act zones Hook / Proof / Convert removed, the walking crowd and an oversized "Chapters" at the foot. Focus ring, Escape, focus trap and scrolling kept.
  - Galleries: `StaticImageReel` has two compositions of one system: "views" (campus: warm black, two columns, captions under unobstructed stills) and "editorial" (cadets: off-white paper, black ink, stills in black and white, uppercase captions, oversized sans heading). The home first-ride journey drops its brown ground, sepia filter and hover zoom.
  - Dark scope unified to the owner's palette: night #171412, bone #F0EBE4, sand #B8ADA2, brass #9A7859; new fixed tokens `paper` and `ink`.
  - Home film: no picture behind it, plain black around the frame on phone and desktop, edges cut clean, the top and bottom shades removed.
  - Console body in the App1 order and colour: "Overview" and its stat cards first, each card with a coloured category icon (`--color-signal-*` tokens), the trend chart in emerald with the previous period dashed in violet, rounded cards; the colour chart set follows below. Still the real enquiry snapshot; nothing invented.
  - STPCI seal also beside the home page's circuit standings; the current page in the top nav has a quiet underline.
  - Follow-up check (1 Nov 2026): the robot's face is a video texture Spline inlines as a `data:` URI; the site's CSP (`media-src`) blocked it, so the dot-matrix eyes behind the visor never played. `media-src` now allows `data:` (media cannot run code); verified on a production build, 0 CSP errors. The eyes are subtle, as in Spline's own scene; no material was edited.
  - The signed-in member area (`/account`) also drops the public footer (`hidesFooter` in `lib/content/site.ts`); not checked signed in. Tests: `npm test` 256/256.
  - Tablet pass (768 and 1024): no sideways scroll on `/command`, `/fleet`, the console, sign-in or the cadet gallery. Fixed one older overflow on `/fleet` at 768 px (the bloodline rows' four-column grid now starts at 1024 px).
  - Reels menu back to its original structure (three act columns, number and title rows, the "3D Model" tag) on the parchment colours, the "CHAPTERS" word kept, the crowd taken out. The crowd now also walks a band at the very foot of `/tournaments`, above the footer (`CircuitCrowd`); the title-scene crowd stays.
  - Logo fix: the footer showed a dark square (the image optimiser served a stale copy of the old crest, and browsers cache `/brand/*` for a day). The footer uses the 192 px file as is, and `LOGO` in `lib/content/site.ts` carries `?v=2` (bump it whenever the artwork changes).
  - Walking crowd removed from the whole site (owner's request): the title-scene band and the foot band on `/tournaments` are gone, the title photo is full screen again, and `CrowdCanvas`, `CircuitCrowd` and `public/animations/crowd-peeps.png` are deleted (in git history). Footer badges (academy and council) are smaller (56 to 64 px, was 80 to 96); the circuit seal 64 to 80 px.
  - Console re-skinned from the supplied Mosaic dashboard template (Cruip, Tailwind v4; read from the zip, nothing copied or installed): a `.console` token scope in `app/globals.css` (gray-100 page, white rounded-xl cards with a hairline shadow, violet accents, gray-900 / gray-800 dark, green / sky / yellow / red / violet signal colours), so every console page follows without edits. `AdminShell` has Mosaic's layout (full-height white sidebar with rounded right corners and a crest header, sticky plain header with bell, theme, view site, initial). Overview toolbar, cards, delta pills, status chips, trend chart, bars and the colour chart set use the template's palette and card radius. The same data and server actions as before; Inter was not added (the site's sans stands in), Chart.js was not added (the existing SVG charts are restyled). Dark mode kept.
  - Sign-in, join and password-reset screens keep the site's original look (ivory page, chestnut buttons): the `.console` scope is set by `AdminShell` only, not by the admin layout.
  - `/anatomy` gets the brain, spine, muscle and heart plate back ("What twenty minutes does to a child."), from the supplied `bsah_reel_03_the_matrix_*.html`: a same-origin iframe (`public/anatomy/matrix.html`, new `MatrixPlate` in `DualBody.tsx`, framing allowed in `next.config.mjs`) placed after "One conversation. Two bodies." The animation, the rider photograph, the four SVG layers, the tabs, thumbnails and the evidence dialog are as supplied. Changed for the site: site fonts (Noto Serif Display, Plus Jakarta Sans) in place of Cormorant, Inter and DM Mono; local GSAP and a prebuilt stylesheet (`scripts/build-matrix-css.mjs` -> `matrix.css`, 22 kB) in place of the Tailwind and GSAP CDNs and Google Fonts; the developer "QA inspector" panel, the registration grid, the old "Reel 03 / 03 of 05" bar and the coordinate footer removed; the overview button now toggles the supplied all-four-systems view; "Section 13 Compliance" wording made public-safe; one phone fix (the single column could not shrink, so the tab row pushed the page sideways). Claims match the ledger (Pendry 2014, Mutoh 2018, Rigby 2025, Garcia-Gomez 2020, each cited; no percentages; heart flagged for review).
  - QA: `docs/qa/redesign-31oct/` (1440 and 390). Typecheck and lint (0 errors) pass; build result in the commit message.
- [x] **31 Oct 2026 · Supplied scenes moved (owner's request).**
  - `/science` robot: the dark stage and raking light are gone; the Spline scene (transparent backdrop, animation untouched) now stands on the page's ivory, its cut-off legs fading out. Spotlight no longer used there.
  - `/tournaments` crowd: removed from the mid-page "gallery" band (`CrowdGallery` deleted) and set walking along the foot of the title scene on ivory (`CircuitTitle`); the photo is `100svh − 13rem` tall so the crowd is in the first screen. Still under reduced motion.
  - Chart set (`/admin`) not moved yet: the owner asked for a public landing page, home and the first four reels excluded; placement and which data to show are to be confirmed.
  - QA: `docs/qa/restyle-30oct/science-robot-*`, `tournaments-crowd-*`. Typecheck and lint pass.
- [x] **30 Oct 2026 · Restyle to the editorial deck references.**
  - `/fleet`: the bento studbook (`StallionBentoGallery`, pinned GSAP gallery that broke on scroll) removed; replaced by `BloodlineIndex`, the eight names as a numbered list on the page ivory (data in `lib/content/fleet.ts` → `bloodlines`).
  - `components/motion/TextAnimate.tsx`: blurIn / slideUp (by word) / blurInUp (by character), once, on `motion`; reduced motion fades only; full string in `aria-label`.
  - `/schools` invitation: black-green palette gone (`--inv-obsidian` → charcoal, `--inv-forest` → leather); the box now stands in a night field (`nightField`, new Higgsfield still) with no panel or frame.
  - `/schools` ROI simulator: every hard-coded hex mapped to role tokens, gold sliders (were browser blue), two-voice heading.
  - `/equipment` and `/safety` kit: hex swatches, copy buttons, rounded cards, badges over the 3D and the watermark removed; now a 01–04 folio with hairlines, framed stills and serif names.
  - Footer: the supplied BSAH crest and STPCI medal, backgrounds removed (crest by Higgsfield background removal, medal by a circular mask), nothing redrawn (`public/brand/bsah-seal.webp`, `stpci-medal.webp`).
  - QA: `docs/qa/restyle-30oct/` (1440 and 390). Lint 0 errors, typecheck, 256 tests pass. `next build` not run (dev server holds `.next`).
  - Second pass, `/journal` and `/verify`: the sphere's chrome is now film credits (text links with a hairline; the pill buttons, avatar bio box, colophon and the duplicate grid button that overlapped the bio are gone); the lone "sovereign stallion" card is now `StallionPortrait`, a framed plate with three numbered marks. `/verify`: the pulsing pill badge is a credit line, hex backgrounds are `bg-night`, the chain is a 01–03 folio, privacy is two ruled columns (`Privacy`). Same QA folder; reduced motion and focus checked.

## Session 31 Oct 2026 · Three supplied components placed (robot, crowd, chart set)
Owner pasted three components and said where each should go. Full note, rights and switches: `docs/ADDED-SCENES.md`.
- **The robot** (`/science`, new top section): the Spline 3D robot, animation untouched, centred on the page, with the raking light behind it. The wording is the site's ("Machines measure. / Horses teach." over the page's own subject). New dependency `@splinetool/react-spline` (asked first; lazy-loaded, about a megabyte, nothing fetched until `/science` opens). The CSP now allows `prod/assets/cdn.spline.design` and, by path only, `https://unpkg.com/@splinetool/` for the runtime's two WebAssembly files. An error boundary means a CDN failure leaves the page standing, not broken. The scene is framed for a wide stage, so on a narrow screen the canvas is held at a minimum width and centred, or the robot falls out of view.
- **The walking crowd** (`/tournaments`, between the action gallery and the podium, as "The gallery"): canvas + GSAP (already a dependency). The sprite sheet was pulled out of the snippet's CDN into the repository (`public/animations/crowd-peeps.png`). Added a `scale` so whole figures fit the band rather than filling it with heads. Skiper UI's required attribution and the Open Peeps credit are kept in the file.
- **The chart set** (`/admin`, above the existing dashboard; also the SAMPLE preview): the four-card bento wired to the **real enquiry snapshot** instead of the demo's invented sales figures — 30-day trend, this window against the one before, every form as a treemap over 7/30/90 days, the week's shape as a radar. Counts and names only, as before. The demo's shadcn surface names are defined in `globals.css` as aliases of the role tokens, so the cards follow `.tone-dark`; the chart colours stay vivid on purpose. **Two corrections to the snippet:** a figure that fell rendered as a green rise (the arrow now turns over and loses the green), and a jump off a near-empty window now reads `>999%` instead of four digits.
- **Checked** (dev server, headless Chromium, 1440 x 900 and 375 x 812): the robot renders and is centred on both, nav clear; the crowd band on both; the dashboard stacks to one column with no horizontal overflow and the SAMPLE flag shows. Reduced motion measured both ways: the crowd is **still** (identical frames 2.5 s apart) and moving without it; the light is simply there (`animation: none`) instead of sweeping. `npm run lint` 0 errors (21 warnings, all pre-existing), `npm run typecheck` clean, `npm test` 256 pass, `npm run build` succeeds.
- **Not verified**: a real phone or GPU, Safari and Firefox, the Spline scene over a slow connection, and the **rights to the Spline scene** (it streams from Spline's CDN, not from this repository).
- **Known limit**: the robot's own idle animation cannot be stopped for reduced motion — it lives inside Spline's runtime. The light around it does respect the setting.

- [x] **3 Nov 2026 · /command hero: cursor-scrubbed cowboy film.** The posed-guide images (CowboyGuide, GuideDesk) are gone; the desk is the terminal alone. `CursorScrubVideo` pauses `public/video/command-scrub.mp4` (all-intra, silent, Gemini mark removed from the footage) and maps the cursor's x inside the hero section to `currentTime` (left = first frame, centre = middle, right = last), eased in a rAF loop; leaving the section returns to the middle frame; touch drags horizontally and `touch-action: pan-y` keeps vertical scroll. Waits for metadata; Data Saver keeps the poster. Verified in Chromium with mouse and touch emulation (left 0.01 s, centre 2.75 s, right 5.49 s, reverse, return, vertical scroll free); lint, tsc and media tests pass. Not run here: `next build` and 390/1440 screenshots of the full /command page (the Mac's node_modules cannot run in this sandbox), so please run `npm run build` once.

## Session 3 Nov 2026 · Sitewide music replaced

- The owner's recording "A Melody from the Open Range | Peaceful Cowboy Music for Relaxation" (channel Music of the Valley, 61 min 40 s, 65 MB) replaces "Windswept". The site plays all of it (`public/audio/music/open-range.mp3`, 64 kbps stereo, 29.6 MB, about -21.5 LUFS, 2 s fade in, 6 s fade out), streamed with `preload="metadata"` and looped; the full file is kept outside the repo (~/Downloads).
- Credit changed in `lib/audio/mixer.ts` (`MUSIC`), the footer and the Sound button label. Licence is **not verified** (see `public/audio/LICENSES.md`); get written permission from the channel before launch.
- Checked: lint (0 errors), typecheck, the file is served, and the Sound button reaches "playing" with the new label. Not checked by ear, and no production build was run.

## Session 3 Nov 2026 · Marwari ear crescent (new ears, cup shader, independent ear motion)

- **Geometry** (`tools/blender/09_ear_crescent/ear_crescent.py`, README there): the scan's horn-like ear tubes are cut off at their roots and re-grown as the breed's crescent, lofted straight off the head's own vertices (no seam): ~6 cm broad base tapering to a blunt rounded tip, curling inward until the tips nearly meet (tip centres 2.2 cm apart; left and right differ a little in length, curl and twist), smooth convex back, front a real cup with a raised rim, the old skin round each root smoothed. Hero/anatomy masters regenerated (`tools/blender/source/marwari_hero_source.blend` tracked; the anatomy master and the pre-ears masters stay local); `marwari-hero`, `marwari-hero-mobile`, `marwari-anatomy` and `anatomy-exhibit` re-exported (+40 KB on the hero GLB, hero coat 17.4k -> 23.3k vertices).
- **Rig**: the same four ear bones, orientations unchanged; only the `Ear_Tip_*` joints moved onto the new centre lines. All clips still play; `Ear_Rotate`, `Alert` and `Attention_Response` lose their ear tracks at load.
- **Shader** (`components/3d/marwari-coat.ts`): a second UV set `EarMask` (TEXCOORD_1) gives cup depth and rim; the cup keeps a dark warm brown, has ambient occlusion, the rim hairs catch a little warm back light, the ear is matte and drops the scan's baked normal map.
- **Motion** (`components/3d/ear-motion.ts`): every `loadMarwari` horse gets independent ears (random per-ear targets and holds, critically damped springs, occasional both-ears-forward with one ahead of the other, occasional one ear listening, cartilage flick, restrained at speed, `mood`/`attend`/`speed` hints; film feeds speed and alert). It runs from the model root's matrix update, so pages call nothing. Reduced motion: ears stay at rest. Per-ear limits were measured on the rig so the tips cannot touch.
- **Checked** (Chromium, /anatomy and the home film): five angles on the live shader (`docs/qa/film/ears_after_5angles_live.png`, before: `ears_before_6views.png`), three idle moments (`ears_idle_three_moments.png`); ears moved independently (left/right yaw correlation 0.28, irregular holds, one listening swivel to 0.69 rad); tip gap over 150-300 random poses per case: idle 6.2 mm, forward 16.5 mm, listening 9.6 mm (vertex to vertex; none touch); lint 0 errors, typecheck, 256 tests pass.
- **Not done / limits**: no production build; not re-checked at 390 px or with reduced motion on every page; no individual hair strands (fur is shader-only); the ear root still sits on the scan's rough skin (hair cards cover most of it); the high-resolution sculpt keeps the old ears; the statue (`statue-cadet-marwari.glb`) was not rebuilt; the cavity colour is dark by design (a black coat), so it reads less golden than the reference photographs. `EarStudy` now sets `ears.enabled = false` and its own tip ease is 0 (the old -0.3 was for the over-hooked tips); it also has a development-only `__earStudy.view()` orbit.

- [x] **3 Nov 2026 · Home hero: crest centred at the top (owner's request).** `components/sections/home/Hero.tsx`: the black BSAH crest (`public/brand/bsah-logo.webp`) sits centred above the copy at 16 rem (phone) to 28 rem (desktop), faded in once. The badge, headline, lede and two CTAs are centred to match the owner's reference; the small placeholder STPCI crest beside the badge is removed. Copy and the stats row are unchanged. Lint (0 errors) and `tsc` pass. Not run here: `next build` and the 390/1440 px screenshots (the sandbox has no Next SWC binary for this platform), so run `npm run build` and check both widths before merging.

- [x] **3 Nov 2026 · Marwari three-view refinement (hero model).** `tools/blender/10_refine/` (see its README): a refined colour map
  (blaze into a pale pink muzzle, four white stockings with ragged tops, horn hooves, warm brown on barrel, flank and lower neck)
  from editable per-effect masks; the tail reshaped into a full bundle that falls near the ground, plus 72 added core ribbons; the
  mane lengthened and draped. Master blend and old GLBs untouched; new `marwari-hero-refined.glb` / `-mobile-refined.glb` wired in
  `components/3d/marwari-paths.ts`; coat shader v10 lets painted marks and the warm brown skip the black grade (inert on old maps).
  Body and eyes byte-identical in the export; rig, bind matrices and all 18 clips unchanged; +2.6 % triangles, +4.6 % bytes.
  L1 anatomy not changed (proportions match the reference within a few per cent). Open: anatomy plate/exhibit still all-black,
  hero poster still the old coat, mane reads grey under strong sheen, lower tail can cross a hind leg in static canter/gallop poses.
  Not measured here: frame time on a real GPU, `next build` (the Mac's node_modules do not run in the Linux shell).

- [x] **3 Nov 2026 · Marwari tail perfected ("Tail Refinement & Perfection" sheet).** Why it looked speckled and thin: the tail shader
  broke every ribbon into about thirty sub-pixel strands and read `uv.y` the wrong way round (in the browser it is 0 at the dock and 1
  at the tip), so the dock dissolved into dither and the tips were cut square; the tail also started 20 cm behind the croup and the
  body has a hole in its colour, occlusion and normal maps beside the dock (a dark-and-tan patch). Now: (1) the bundle starts inside
  the croup on the quarters' midline and leaves it as a tight rounded collar, no gap; (2) 176 locks (72 original ribbons reshaped,
  104 added as `Marwari_Hair_Add_Tail`) in three depth layers with their own width, length, phase and S-curve; (3) 7 cm at the dock to
  about 25 cm across and 23 cm deep, flaring at the ends; (4) lengths staggered (tips 10 to 55 cm above ground), locks narrow to
  points, so the end is soft; (5) shared slow bow plus spring flow. `marwari-hair.ts` v10 shades the tail as solid locks with a
  one-pixel soft edge, strands as tone and highlight only (faded below two pixels), core darker than outside, dock in shade, stock
  GGX wash replaced by clumpy strand sheen; the mane branch is untouched. `fix_dock_texture.py` + `build_refined.py` fill the hole in
  the three coat maps. Export: hair 2 288 -> 5 408 vertices, triangles 49 364 -> 52 276 (+5.9 %), file +5.9 % (mobile +5.2 %);
  body, eyes, rig, bind matrices and 18 clips unchanged; tail stays attached through Walk, Trot, Canter, Gallop and Tail_Sway.
  `tsc` and eslint pass. Rollback: `marwari-paths.ts` back to `marwari-hero.glb` / `-mobile.glb` (untouched; the new hair shader draws their old
  tail as plain solid cards), and `git checkout components/3d/marwari-hair.ts` to bring the old shader back. Open: still cards, not strands (very large close-ups show straight pointed blades); lower tail can
  cross a hind leg in the static gallop pose; real-GPU frame time and `next build` not measured here. Captures:
  `scratch/marwari-refine/captures/tail_closeups.png`, `tail_before_after.png`.

## 4 Nov 2026: eight supplied 3D models placed

The owner supplied eight generated image-to-3D models (about 1.9 M triangles, 52 to 68 MB each), recreations of pictures already on the site. Each was welded, decimated and Draco-compressed to 0.7 to 1.3 MB with `tools/blender/11_supplied/prepare_supplied.py` (the existing statue recipe plus a weld step: without it the decimation tore the envelope into shards). Sources are kept locally, git-excluded. Placed where the same subject already appeared:

- **/fleet covenant:** frame I (black stallion and the hand) and frame III (bay stallion and the hand) now show the 3D heads in place of the stills; the stills are the fallback.
- **/tournaments:** the council's medal, beside the line that names it. **/about:** the emblem where the monogram stood, and the sealed envelope above the Chairman's letter.
- **/statue and /lithos:** the cadet-and-Marwari bronze on its plinth. **/verify** title: the same pair without the plinth.
- **/equipment and the home panel:** the tack set replaces the riding-gear scan (300 k triangles; a 100 k copy for phones).

New `components/3d/ModelPlate.tsx` (+ `ModelPlateCanvas.tsx`): a frame that loads three.js and the model only near the screen, stops drawing off screen, stands still with reduced motion, scrolls on touch, and keeps the replaced picture as its fallback. Table of files and where each is shown: `tools/blender/11_supplied/README.md`. Checked in a browser at 1440 and 390 px (no page errors, every file requested once). Not checked: a production build, real-GPU speed, Safari. Three tests already failed before this work (uniform and Pratap images in the media guard and manifest, another session's unfinished files); the manifest here lists the nine new models only.

## Session 4 Nov 2026 · `/statue` golden halo (uncommitted)
- **Chapter 01 · Origin halo:** `CinematicStatueScroll` + `StatueEditorial.module.css`. The museum spotlight and core light behind the 3D canvas are replaced by one CSS-only eclipse ring (conic ramp cut to a hairline by a mask, brightest at the upper right, a soft bloom and an inner glow, copper-gold #B88A50), about 72 % of the viewport height (`min(72vh, 94vw)`), centred on the horse's head and the rider. It sits in the z-0 layer under the canvas (z-10), so it can never cover the model; the vignette keeps the outer edge near black. A 7 s opacity breath; no animation under reduced motion. No change to the monument, camera, chapter text or scroll. Checked at 1440 and 390 px; lint and typecheck on the file.

- [x] **4 Nov 2026 · /cadets: navy ceremonial uniform gallery and 3D model (owner's request).** Five new photographs of the same navy and gold uniform (Higgsfield `nano_banana_pro`, 2K, from the owner's reference cadet photo): `navy-standing`, `navy-detail`, `navy-rear-saddle`, `navy-mounted` (helmet on) and `navy-cohort-three`, plus a mannequin studio shot (`uniform-mannequin`) in `public/images/academy-uniforms/` (6 files, 28-146 KB each as WebP). `UniformGallery` (four portraits and the cohort) and `UniformViewer` (a 3D turntable, `UniformCanvas`) follow `UniformCollection` on `/cadets`. The model is `public/models/bsah-cadet-uniform.glb`: Meshy image-to-3D from the mannequin shot (41.5k triangles, 11.3 MB raw), then glTF-Transform optimize (Draco, WebP textures, 2048 px) to 1.1 MB. The generated texture bakes flecks in as full metal, so the viewer drops the metal map (navy reads as navy, the braid stays gold). Drag sideways, arrow keys or two buttons turn it; `touch-action: pan-y` keeps phone scrolling; no idle turn under reduced motion; the mannequin photo stands in while it loads or if WebGL fails. AI-generated, flagged on the page. Costs: 12 credits (images) + 30 (model). Lint (new files) and `tsc` pass; the model was checked from four sides in headless Chromium. Not run here: `next build`, and the page itself at 390/1440 px (no Next SWC binary for this platform), so run `npm run dev` and look at `/cadets`.

## 4 Nov 2026: registration and admissions system

Four kinds of application (cadet enrolment by a guardian, school, staff, partner) on the live operations schema, with a tracked
status, documents in a private bucket, guardian consent, admissions review, enrolment-fee checkout (Razorpay, verified webhook) and
enrolment into the operations cadet with a passport QR. New role ADMISSIONS; minors never get a login. Migration
`supabase/live/migrations/20261104001400_registration_admissions.sql` (+ rollback, + replica tests: 337/337). Routes `/register`,
`/login`, `/enroll`, `/enroll/status`, `/schools/apply`, `/careers/apply`, `/partners/apply`, `/sovereign`, `/admin/admissions`,
`/admin/applications`, `/admin/cadets`, `/admin/schools`. Also fixed: on the live project every non-staff sign-in was signed out again
(the sign-in looked for the website-only `member_accounts` table); it now goes to `/sovereign` or the page it came from.
Docs: `docs/REGISTRATION_{AUDIT,ARCHITECTURE,SETUP,SECURITY,TEST_RESULTS}.md`. Not applied to the live database (no access from this
workspace); no live payment, e-mail or signed-in run was possible.

- [x] **4 Nov 2026 · Marwari eyes rebuilt (owner's references).** `components/3d/marwari-eye.ts`: the exported 3 cm round beads are rebuilt at load against the coat (mean surface point and normal within 2.5 cm of the painted socket) into a shallow ellipsoid set into the face, so the coat cuts an almond opening about 5.5 x 3.4 cm with the cornea 4.8 mm proud. New iris shader: near-black brown, warmer lower edge, wide horizontal pupil with granula, upper-lid shadow, a faint sclera sliver at the rear corner; the clear coat carries the studio reflections. `marwari.ts` runs it after the traverse (it needs the coat). Applies to every page using `loadMarwari`: home hero, /anatomy plate, stride study, ear study. Checked in headless Chromium with the site's own loader (before/after sheet); tsc and lint pass. Not done: eyelashes.

## Session 4 Nov 2026 · Production security audit (fixes committed, not deployed; NO-GO)
- Reports: `docs/security/01-architecture-audit.md`, `docs/security/SECURITY-AUDIT.md`. Live checks were read-only (anonymous REST/Storage with the public key; production headers); the connected Supabase account cannot reach the BSAH project, so live RLS and Auth settings were not inspected from the inside.
- **Fixed in code (not deployed):** F-06 open redirect after an e-mail link (`/auth/confirm` now uses `safeNext`); F-07 Supabase session cookies HttpOnly, SameSite=Lax, Secure in production (`AUTH_COOKIE_OPTIONS` in `proxy.ts` and `lib/supabase/server.ts`); F-11 a stable rate-limit salt when no salt variable is set. Tests: `tests/security-audit-fixes.test.mjs` (3/3).
- **Still open, confirmed live:** anonymous visitors can read horse microchip ids / CCTV link columns and hub revenue shares (S3/S4); the prepared migration 001200 needs owner approval and database access. S5, S7, S8, S9 (key rotation) unverified.
- Checks: typecheck pass, eslint on touched files clean, `npm run build` pass, no secrets in source, git history or client bundles, `npm audit` 0 production advisories; `npm test` 271/279 and e2e smoke 16/19, every failure in media and home-page tests from other uncommitted work.

## Session 4 Nov 2026 · Sign-in with Google, e-mail and phone code
- Report: `docs/AUTH_METHODS.md` (what works, what fails, manual steps). One sign-in page, three methods, one landing rule by role (`lib/auth/destination.ts`); no browser Supabase client; session cookies unchanged (HttpOnly, Lax).
- **Added:** "Continue with Google" (PKCE on the server, return at `/auth/confirm?via=google`); phone number + 6-digit code (`sendPhoneCode`, `verifyPhoneCode`, rate limited per visitor and per number); e-mail sign-up confirmation now lands by role (the old fixed `/account` was a dead end on the live schema) and an unconfirmed address can ask for the link again; plain-language errors (`lib/auth/errors.ts`).
- **Found live (read-only):** Google answers `redirect_uri_mismatch` (the Supabase callback is not an authorised redirect URI in Google Cloud); phone sign-up of a new number returns HTTP 500 because `public.users.email` is NOT NULL. Fix prepared, **not applied**: `supabase/live/migrations/20261104001500_phone_and_oauth_signup.sql` (+ rollback, replica tests 72 to 74).
- Checks: typecheck pass, eslint on `app` and `lib` clean, `npm run build` pass, replica suite 363/0, 91 auth-related unit tests pass; full `npm test` still has 8 media and loader failures from other sessions (fleet and emblem files). Real Google and SMS sign-ins were not performed.

## Session 6 Nov 2026 · `/worlds`: Four Worlds, one horse (new isolated route)
- **What:** a scroll-controlled 3D film, a separate page at `/worlds` (not linked from the nav yet). ONE HORSE, FOUR WORLDS: 01 Origins (golden-hour valley, river, academy, the black Marwari on a hill; establishing → push-in → orbit → medium → eye), 02 Life (through the eye into cells, vesicles and light pathways; the horse of light from `anatomy-exhibit.glb` with shell → muscles → skeleton), 03 Legacy (Rajasthan-type hill fort, desert, wet sand, cavalry with lances; **no flags or banners**, no specific person or event), 04 Beyond (Earth, gold orbital rings and arcs, observation platform, final CTA). Transitions are real two-world dissolves: iris (eye), dust, cloud. Spec, shot list, file map: `docs/FOUR_WORLDS.md`.
- **Architecture:** `components/worlds/` (core: engine, timeline, camera checkpoints, horse rig, post chain, quality governor, assets, kit; scenes: one module and one lazy chunk per world, each ~9-12 KB gz), `app/worlds/page.tsx`, `lib/content/worlds.ts`. GSAP ScrollTrigger synced to Lenis, deterministic and reversible (pure function of progress), gentle snap onto five story beats, reduced motion and no-WebGL fall back to four stills rendered from the real scenes (`public/worlds/posters`). The hero horse is the refined Marwari with the plain black coat map swapped in (`public/worlds/shared/coat-black.webp`).
- **Blender:** all world geometry built by scripts in `tools/blender/12_worlds/` (Blender 5.0.1, bpy in a Linux container): valley terrain + academy, fort + ridge + cavalry riders, platform + arcs + star field. Third-party: Poly Haven / ambientCG (CC0), Solar System Scope Earth/Moon textures (CC BY 4.0, credited on the page). Per-world download 1.5-4.2 MB; only the current world and its neighbours are in memory.
- **Checked:** `tsc` (whole project) and eslint on the new files pass; `next build` passes (`/worlds` static); captured in headless Chromium (SwiftShader) at 1440×900 and 390×844 across all worlds and transitions (`tools/qa-worlds/capture.mjs`); reduced-motion page (no canvas, stills + copy); chapter rail by keyboard (focus ring, Enter jumps). Measured per frame (all passes, high tier): Origins ~700k triangles / 44 calls, Life ~285k / 18, Legacy ~330k-820k / 20-88, Beyond ~140-300k / 37-69; low tier roughly half.
- **Not done / limits:** no real-GPU frame rate yet (software renderer only; 60 fps not claimed); Safari and real phones untested; Origins over its 300k-triangle aim (grass, terrain); placeholders: tree sprites, low-poly riders/props, small Beyond skyline, shader-only cells. The footer video poster 404 seen in captures is from the media folders not copied to the test container, not from `/worlds`.
- **6 Nov 2026 · `/worlds` fixes after the first run on a real Mac GPU (Chromium, Apple GPU).** Found with the built-in browser: the first world drew black while Legacy and Beyond were fine; turning the bloom off fixed it, so a non-finite pixel in the Origins scene was being spread by the bloom blur. Added a sanitize pass before the bloom (`core/post.ts`; tests the float exponent bits so it survives fast-math drivers). Faster start: the horse and Origins now download together (`core/engine.ts`), shaders compile with `compileAsync` instead of freezing the page, and the first-frame poster (`/worlds/posters/origins.webp`) shows under the canvas until the engine's first frame is on screen, so there is no black wait. The frame governor ignores the first 150 frames (shader compiles are not the device's real speed). Same assets, same tiers: no quality removed. Still open: the Mac stepped from high to medium at once (about 700k triangles in Origins), a levels-of-detail pass on the terrain and grass would keep high; dev mode (`npm run dev`) is much slower than a production build.
- **6 Nov 2026 · `/worlds` in the navigation, soundtrack, Swiss type, lighter scrolling.** `/worlds` is reel 18 "Four Worlds" (Reels menu, Act I) and "Worlds" in the top bar (links now show from 1440 px: at 1280-1439 px the bar already ran under the wordmark); sitemap updated. The owner's track (`public/audio/music/four-worlds.mp3`, normalised, 128 kbps, 2.4 MB, listed in `scripts/media-manifest.json`; origin and licence not verified, see `public/audio/LICENSES.md`) plays on the site's music bus while the film is open (`setMusicSource` in `lib/audio/mixer.ts`), tied to the Sound switch (new "Sound on/off" in the film's bottom bar = the nav's "music" mode); leaving puts the open-range recording back. On-screen type rebuilt as a Swiss grid: big numeral, hairline, world name, one short line, a bottom bar with progress, the four worlds, Smooth and Sound; the static fallback uses the same type. Smoothness: removed the scroll snap, film shortened (1300/1000 svh), Lenis follows the wheel more closely on this page, overlay updates without React re-renders, resolution scale + 30 fps at rest + MSAA by tier, faster tier drop, textures uploaded ahead (one per frame), and a real bug fixed (a second animation-frame chain started on every tier or scale change and halved the frame rate). Measured in the built-in browser on the Mac (1440x900, narrow GPU budget): scrolling Origins ran ~30 fps in Auto, 60 fps in Smooth mode; later worlds 60 fps median; hitches of 150-450 ms remain when a world is first entered in a fast test scroll (loading on the main thread). Not tested: Safari, real phones, a hidden-tab resume of the soundtrack.
- **7 Nov 2026 · `/worlds` restore and refine.** Objects and effects had vanished because the quality tiers removed content at runtime whenever the (more aggressive) frame governor stepped the Mac down: density, bloom, shadows, two-world transitions, water and Beyond floor reflections, geometry detail, full textures and the full horse model. Tiers now change only resolution, multisampling and shadow-map size (`core/quality.ts`, gates removed in `scenes/life|legacy|beyond|origins.ts`, `core/engine.ts` always loads the full horse). Verified in the built-in browser on the Mac: identical triangle counts at `?tier=low` and `high` (Origins 697k, Life 314k, Legacy 1.06M, Beyond 297k, dust transition 1.46M), 60 fps, each world at start/middle/end plus a transition, desktop 1440x900 and phone 390x844. Also fixed: the fort failed to compile when Legacy was reloaded (stacked sky fog patch). Pacing: capped, eased camera glide (a full flick takes ~20 s), film 2100/1600 svh, wheel x0.6. Letterbox opens slowly at the start, breathes with each transition, closes at the end. Interface: only the music ON/OFF button; chapter cards, bottom bar, index, Smooth switch, hint, loading line and final call to action removed (world names kept as screen-reader text); site nav hidden on `/worlds`, "Return to the academy" under the film. Not done: real phone and Safari untested; on portrait screens some shots frame the subject off-centre (composed for landscape); Life's look is still more monochrome gold than the reference concept (green tissue, light bursts).
- **7 Nov 2026 · `/worlds` becomes the site's cinematic intro.** The scroll film now plays by itself (`core/director.ts` clock: 76 s + 8 s ending, slow on each hero moment and transition; `engine.play()` waits when a world is still loading). It plays once per browser session before the homepage (`components/worlds/WorldsIntro.tsx`, mounted in `app/layout.tsx`; `lib/opening/intro-boot.ts` decides in `<head>`, hides the page and marks the running-horse loader as seen), starts only when the horse and Origins are ready, and ends with the letterbox closing, black, then a 2.2 s reveal of the homepage. Text: one large headline and one sentence per world, animated per word. Controls: Sound and Skip intro (Esc also skips). Reduced motion, no WebGL 2, data saver and 2G skip it and show the page; `/worlds` replays it (stills + credits for reduced motion / no WebGL), `/worlds/credits` carries the CC BY credit (footer link "Film credits"). All scenes, Blender assets, lighting and effects untouched (tier fix of 7 Nov kept). Checked in the built-in browser on the Mac: full run of the film (60 fps), text on desktop 1440x900 and phone 390x844, Skip and the reveal, once per session, `/worlds` handing over to the homepage, `tsc`, eslint, `tests/intro.test.mjs` (boot rules and clock). Not tested: reduced motion in a real browser (rule is unit-tested), Safari, a real phone, a slow network (the waiting logic is not exercised), the soundtrack ending with the film. `npm test` shows 3 failures from the owner's uncommitted motion-lab work (`/models/motion-lab` not wrapped in asset()), none from this change.

- [x] **7 Nov 2026 · Motion Lab multi-animal upgrade.** Species detection (horse, dog, cat + six box-only species), tracker with IDs, species-aware pose and movement, per-animal PDF reports. Gait "100% unclear" traced to unstable body-length normalisation and drift (fixed). Pose PCK@0.1 0.914 on 240 AP-10K validation instances. Results, failures (grayscale cat, wild-dog pack) and untested items (Safari, iOS, Android, real camera, build, cloud save): `docs/MOTION_LAB.md`. Lint, typecheck and 26 unit tests pass; `npm run build` not run.

- [x] **8 Nov 2026 · `/worlds` sound, camera, tail.** Synthesised text-pop sounds and four world-opening cues (`components/worlds/core/sfx.ts`), music starts by itself with only a small animated indicator (button removed), camera speed made near-linear (`core/camera.ts`, `core/director.ts`), horse tail now fine golden strands (`scenes/life/shaders.ts`, `scenes/life.ts`). `tsc`, eslint, `tests/intro.test.mjs` pass; tail checked in the built-in browser. Not heard on a real speaker by me, music and cues need one click/key/touch first (browser rule), camera smoothness not yet judged over a full run.
- [x] **7 Nov 2026 · Opening cleanup.** Horse-zoom opening removed (loader keeps the running horse and a plain fade). The Four Worlds intro film is the first-visit opening, remembered in localStorage (`bsah-intro-seen`, written when the film ends), plays by itself, and fades 2.8 s into the live home hero (the page is revealed beneath it, no cut). `/cadets` title photo: spacing below it, a crop that keeps cadet and horse in view, ivory caption. Tests updated (`opening`, `intro`). Checked in Chromium at 1440 and 390 and with reduced motion; Safari and phones not tested; `npm run build` not run.
- [x] **7 Nov 2026 · /worlds back to the scroll film.** `/worlds` is the scroll-controlled Four Worlds again (`FourWorldsScroll`, restored from `e4a6504`, its own overlay, sound button and CSS module); no autoplay there. The autoplay film remains the first-visit intro only. Horse sounds (idle neighs/snorts, ambience) are held back while the film is up (`WorldsSound.tsx`); the film's music and text sounds stay. The "Sound off · turn on" switch is removed from the intro. `WorldsReplay` deleted.
- [x] **7 Nov 2026 · /worlds text and sound.** The scroll `/worlds` page shows the intro's headline and sentence per world (placed by scroll position, `STORY` shared in `core/director.ts`) with the film's text sound. The per-world cue sounds were removed from the intro and the page: only the text sound and the music stay. Horse sounds are held back on both.
- [x] **7 Nov 2026 · Pre-release checks.** Fixed three failing media tests (Motion Lab models moved to `public/motion-lab/models/`, outside the media folders and still git-ignored; `npm run motion-lab:assets` fetches them), regenerated the stale media manifest (the re-trimmed `four-worlds.mp3`), ESLint now ignores the generated LiteRT runtime and `test-media/`, menu number of Motion Lab is 19 (it duplicated Four Worlds' 18). Checked: typecheck, lint (0 errors), 337 unit tests, production build, `npm audit --omit=dev` (0), security headers, no exposed files or source maps, `/auth/confirm` redirects. Not run: Playwright e2e and Lighthouse (not installed in the project).

## 2026-11-07 · Life world: new horse of light

- Replaced the anatomy-exhibit horse in the Life world (`/worlds` and the home intro) with the owner's Tripo model, optimised to
  `public/models/horse-of-light.glb`: 1.9M → 35k triangles, Draco geometry, WebP texture, 55 MB → 255 KB.
- The model has no rig, so `lightHorseMaterial` (`components/worlds/scenes/life/shaders.ts`) gallops it in the vertex shader: each leg
  swings at shoulder/hip and folds below the knee in rotary-gallop order, the body rocks and lifts twice a stride, the neck nods.
  Lit gold body (key light, floor bounce, specular, fresnel rim, the travelling band of light); fades in on the old reveal beat and
  brightens on the muscle and bone beats. Travel, jump, wings, trail and camera path unchanged; the strand tail is gone (the model
  has its own).
- Checked at 1440 and 390 (the hold at p=0.37, close-up at 0.44); two frames 350 ms apart confirm the stride. lint (0 errors),
  typecheck, 337 tests and build pass. The media manifest was regenerated.

## 2026-11-07 · Horse of light: wings off, legs fixed, lighter file

- Removed the wings of light (and the now-unused `life/wings.ts`, `life/tail.ts`). The flight beat keeps its rise, without wings.
- Legs: the knee hinge and the hard left/right and fore/hind splits are gone (they kinked and tore the legs). Every weight is now a
  smooth ramp; each leg swings from shoulder or hip and curves more toward the hoof. Smaller swing, rock and nod.
- Silhouette feathers over the last few degrees so the outline is soft, not stair-stepped, at any resolution.
- `horse-of-light.glb` 255 → 204 KB (tighter Draco quantisation, WebP q80), same 35k triangles.
- Checked at 1440 (three frames 450 ms apart and the flight); tests 337/337, lint 0 errors, build pass.

## 2026-11-07 · e2e: returning visitor marks the intro seen for this visit

- The intro now remembers "seen" per visit (sessionStorage, commit 8c9e209), but the e2e setup still set localStorage, so in CI the intro
  covered the home page and the hero-film check failed at 360 px. The e2e init script now sets `bsah-intro-seen` in sessionStorage.

## 2026-11-09 · New opening film; original kept; gallop clip on /cadets

- Home hero: the owner's 65 s Marwar film (`copy_8595A2EA….MOV`, 4K 2:1) replaces the opening film under the doctrine screen.
  Encoded to `public/video/hero-marwar-desktop.mp4` (1920×960, 15 MB) and `-mobile.mp4` (960×480, 6 MB) with loudness-normalised AAC,
  plus WebP posters; plays muted with the existing controls (sound, ±10 s, seek, skip). Its band is the film's own 2:1 shape and the
  picture fills it edge to edge (no mask or crop). On a phone that makes a full-width 2:1 band, like before.
- The original opening film is kept: the same `HeroFilm` player with `FIRST_FILM` (`lib/content/hero-films.ts`) as its own section
  (`#first-film`, no "Skip intro") after `HorseFirst` on the home page, under a short "The first film" caption.
- `HeroFilm` now takes a film spec; `OPENING_FILM` keeps the `#top` anchor ("Replay opening film" still lands on it).
- `/cadets` title: the owner's 9 s black-Marwari gallop (`Create_visual_with_horse_ears….mp4`, 1.3 MB, silent) plays behind the title
  (`components/film/TitleLoopVideo.tsx`: on-screen only, never under reduced motion or Data Saver, poster until the first frame).
  A gradient holds the text; the cadet panel sits on top. Looks right in the dark and the light theme.
- e2e hero check rewritten for the 2:1 band and the kept original film (passes at 360/390/430/1440); engineering-browser file names updated.
- Not done: the old poster `hero-main-poster-mobile.webp` is deleted in the owner's working tree, so the original film uses its
  desktop poster on phones. The `/cadets` clip is the only place the gallop video is used.

## 2026-11-09 · /journal: gallop clip band

- `/journal`: the 9 s black-Marwari gallop (`horse-ears-gallop.mp4`) plays silently in a full-width band (21:9, 16:10 on phones) under the
  Chronicle masthead, via `TitleLoopVideo` (on-screen only, still under reduced motion or Data Saver). Checked at 1024 px: plays, no overflow.

## 2026-11-09 · Gallop clip: generator watermark removed

- The 9 s gallop clip carried the generator's four-point sparkle mark (bottom right, about 75 px at 1080p). It is now removed from the file
  itself (ffmpeg `delogo` over x 1695, y 854, 90×92 of the 1920×1080 source) and the poster re-made, so it is gone on /cadets and /journal
  at every size. Checked on frames at 3 s and 7 s. File 1.30 MB.

## 2026-11-09 · Sound menu: same icon row, three clear sounds

- The sound menu keeps its icon row (note, horse, waveform, mute). The three sounds are now named by what they play, in the tooltip and
  for screen readers: **All sound** (theme song + horse sounds), **Horse sounds** (no song), **Theme song only** (no horse sounds), then
  Mute. The button reads ALL / HORSE / MUSIC / OFF. Tooltips wrap (max 12 rem) so the longer text stays on screen.
  (An earlier version of this entry turned the menu into text rows; the owner asked to keep the icon UI, so that was reverted.)


## 2026-11-09 · /cadets: background video removed

- Owner's request: the gallop clip behind the /cadets title is removed; the title section is back to exactly what it was (headline, line,
  cadet photograph). The clip now plays only on /journal. `TitleLoopVideo` stays for that page.

## 2026-11-09 · Sound menu: "Horse sounds" answers with a horse

- Pressing the horse icon now plays a horse sound at once (neigh, call or snort, a little louder than the ambient ones) via
  `previewHorse()` in `lib/audio/engine.ts`, called from `applySoundMode("horse")`. It sets aside the 12 s spacing rule for that one
  press, so repeating the press also answers. Checked in the page: pressing it after the song-only mode played snort.mp3.
  Not heard on real speakers; a film playing with sound on still owns the sound stage and silences it by design.

## 2026-11-12 · Launch audit (main at 3de3f14)

- Checks on latest main: lint 0 errors (warnings 23 → 20 after removing an unused import, an unused map index and a stale
  eslint directive), typecheck pass, 337/337 unit tests, production build pass, browser e2e 19/19.
- Dependencies: `npm audit --omit=dev` 0 vulnerabilities; 7 moderate in the dev-only lint toolchain (minimatch ReDoS), not shipped.
- Secrets: no keys in tracked files (only placeholders in docs and tests); only `.env.example` is tracked.
- Server code: every admin/enrol action checks the session (`requireStaff`, `requireAdmissions`, `requireAccount`,
  `requirePrivilegedSession`); public actions (login, phone codes, trustee unlock, verify, MOU PDF, leads) are rate-limited
  (database limiter shared across instances) and validated with zod; the dev dashboard refuses production; the Razorpay webhook
  checks the signature over the raw body.
- Live site (project-t9r95.vercel.app, on latest main): all 41 sitemap routes 200; private routes redirect to login; /dev 404;
  HSTS, CSP, X-Frame-Options DENY, nosniff, referrer and permissions policies present (camera allowed only on /motion-lab);
  database up; satellite map works (MapTiler key set); home has no failed requests or console errors; no overflow at 390 px.
- Not launch-ready yet (owner actions):
  1. Live database privacy: anonymous clients can read `school_hubs` (incl. revenue share and contact e-mail) and
     `equine_fleet` (incl. microchip id and stall CCTV stream URL). The fix `supabase/live/migrations/20261023001200_anon_privacy_hardening.sql`
     is prepared but not applied; it needs the owner's approval (shared database). Not applied here.
  2. `blackstallion.academy` has Cloudflare nameservers but no A/CNAME record, so the domain does not load; add it in Vercel and Cloudflare.
  3. robots.txt disallows everything: set `NEXT_PUBLIC_ALLOW_INDEXING=1` on Vercel at launch (with the privacy notice).
  4. `20261106001700_motion_lab.sql` is not applied, so Motion Lab cloud save is off (local saves work).
  5. Open owner items from PRODUCTION_READINESS.md §5 (staff account, key rotation, branch protection, paid plans, legal sign-off).
  The site's Supabase project is not in the connected Supabase account, so its security advisors could not be run.

## 2026-11-14 · Painted /legend journey, real horse galleries, trainer/parent/school campaign, EndCard removed

- **/legend** is one continuous painted Marwari journey (`components/sections/legend/journey/`, content in
  `lib/content/marwari-journey.ts`): 20 layered paintings in four acts (Land 00 10 02 01 11 · Body 03 12 04 13 14 15 · Service
  05 06 16 17 07 · Return 08 19 18 09). Background, subject and foreground are separate DOM layers in one 16:9 stage, each with its
  own scrubbed, reversible GSAP recipe (travel, gait cadence, push to the ears, a one-off leap, colour draining at the cart, studbook
  reveal, dust/lantern/embers/ripple atmosphere). Panorama/plate scenes hold a sticky stage below the 80 px nav with a still reading
  panel on the painting's quiet side; detail/inset scenes are two-column folios; phones get painting then text. Reading mode and
  reduced motion are fully static. Status labels (illustration / reconstruction / folklore / interpretive) and caveats are HTML.
  Layers mount within ~1 screen of view: 3 painting requests at load on desktop, 6 on phones. WebP derivatives (13 MB) from
  `scripts/build-marwari-journey.mjs`; PNG masters git-ignored. The 3D museum, `LegendScenes`, `RevivalTimeline`, `lib/museum`
  and `components/3d/museum` are removed (no other consumers).
- **EndCard** ("Next reel") removed from all 15 pages and the statue scroll; `components/film/EndCard.tsx` deleted (owner).
- **/fleet real horses**: 106 owner photos reviewed; 8 individual-horse galleries (20 views, same session + matching markings only)
  and a separate 22-photo single-photograph collection; 64 excluded (12 Ekaterina Druz, 13 signature, Alamy, Gill Photography and
  other marks, identifiable people, collages, duplicates, unmatched views). Owner confirmed permission for unwatermarked photos; no
  watermark removed; edits limited to WebP re-encode + metadata strip. Manifest with exact source names and checksums:
  `lib/content/real-horses.manifest.json` (`scripts/build-real-horse-gallery.py`). Lightbox: buttons, arrows, Escape, swipe, focus
  trap/return, deep links `#horse-study-0N`. The fleet portrait now uses a labelled real photograph (not a fleet horse).
- **Campaign** (AI concept illustrations, labelled): trainer uniform series on /cadets, ring visit on /parents, ring programme with
  the ring background band on /schools (`components/sections/campaign/CampaignSections.tsx`, `lib/content/campaign.ts`).
- No real passport/identity photos were found in the workspace; none placed.
- Checks: typecheck, lint 0 errors, 337/337 unit tests (clean tree), build, e2e 19/19; Playwright screenshots at 1440x900 and
  390x844 in `scratch/screens-2026-11-14/` (33 images; nav ends at 81/65 px with nothing under it; no horizontal overflow).
- [x] **14 Nov 2026 · /legend: the horse breathes, per-act atmosphere.** In every one of the 20 painted scenes one horse has
  idle life on its own clock (not scroll): a feathered copy of the head and upper neck nods 0.9–2° about the withers, a feathered
  barrel copy breathes 1.4 %, and a light silhouette sweeps the mane through a moving band. The cut-outs hold riders and handlers too,
  so the whole layer never moves. Coordinates per scene in `lib/content/marwari-journey.ts` (`idle`); rig in `Subject`
  (`components/sections/legend/journey/MarwariJourney.tsx`). Atmosphere (`ambient`): desert scenes get two depths of dust motes and a
  horizon haze, battle scenes (05, 06, 16) rising sparks with a low glow, palace and courtyard scenes (03, 04, 08, 18, 19, 09) soft
  light shafts; 07, 14 and 15 keep only their existing scroll fx. Effects sit in the stage under the reading panel and thin out on
  its side. All loops are CSS transform/opacity (house curve), pause off screen (`data-live` via IntersectionObserver) and are not
  rendered in reading mode or reduced motion (plus a CSS guard). The journey CSS now uses the fixed `--color-offwhite` for its light
  accents, because the always-dark work remaps `--color-ivory` to near-black.
  Checks: lint 0 errors, typecheck, build pass. Screenshots (own headless Chrome, the shared Playwright profile was busy) at 1440x900
  and 390x844 with a frame-to-frame diff confirming the nod, breath, motes, sparks and shafts; reduced motion renders only the base
  layers; nav clear in the top 120 px. Not checked: Safari, a real phone's GPU cost, frame rate.
- [x] **14 Nov 2026 · Story posters on the four history scrolls.** `/story/pratap-chetak`, `/story/rani-lakshmibai`,
  `/history/india` and `/history/world` now open on a full-screen film-poster key art (`components/film/StoryPoster.tsx`):
  100svh, slow Ken Burns push-in (32 s, origin at the subject), `shade-b`/`shade-l` plus a deeper wash of the `--color-night`
  token, label + two-voice `Headline` (h1) bottom-left, a "Begin ↓" link to the title card, top padding ≥ 120 px, `tone-photo`
  scope (dark, role tokens only). Reduced motion: still image, text fades only. New optional `opening.poster` (ledger id) in
  `lib/content/history/types.ts`; when it resolves to accepted art, `HistoryPages.tsx` renders the poster first and the title card
  below keeps only the lede, reading toggle and contents (the anthology's old opening figure is skipped). Art, all in
  `docs/history-scrolls/ASSET_LEDGER.json` as role `poster`, accepted with review notes:
  - `PR-POSTER` (Higgsfield gpt_image_2_6, high) Pratap on Chetak at Haldighati; `JH-POSTER` (medium) the Rani riding from Jhansi fort
    with her son. Both inspected at full size: anatomy complete, no lettering, lower-left calm.
  - `IN-POSTER` is a composite of accepted art (IN00 + IN02-S horse doctor + IN07-S Jodhpur Lancer); `WO-POSTER` is WO00 unchanged.
    Both are **interim**: Higgsfield credits ran out (1.25 left after the second poster). Generate the India and World montages
    when credits allow and replace the two files at the same paths.
  - Checks: lint 0 errors, typecheck and `next build` pass (all four routes static). Screenshots of all four routes at 1440×900 and 390×844 (and reduced motion
    at 390) from the running dev server: one h1 per page, poster label top ≥ 276 px desktop / 526 px phone, nav clear; Begin lands
    the title card at 128 px; focus ring visible on Begin. `npm test`: 330/337, the 7 failures are outside this change (BondHero
    asset(), intro film clock, other sessions' new stills, and `media-manifest.json`, which needs `node scripts/media-manifest.mjs`
    once the in-flight media settles; it will also pick up the four new `poster.webp` files).
- [x] **14 Nov 2026 · Owner's site pass (dark always, nav, intro cut, sound, crest, tournaments, passport, parents, curriculum).**
  - Always dark: `<html data-theme="dark">` is static in `app/layout.tsx` (viewport `#171412`, `colorScheme: dark`); the theme toggle
    and `lib/theme/theme.ts` are deleted.
  - Nav: the bold two-line wordmark ("Black Stallion / Academy of Horsemanship", `Wordmark layout="bold"`) sits where the page links
    were; the links live in the Reels menu. Flex layout, so it never sits under a control.
  - Opening film: two worlds, Origins → (iris) → Legacy, ending as the camera rises into the cloud (`FILM_SECONDS` 42,
    `END_SECONDS` 3.4). Life (cells) and Beyond (space) are deleted with their code, posters and `public/worlds/beyond/`; /worlds
    and the Reels entry ("The Opening") follow. Checked live: hill → eye → fort → cloud → dark home.
  - Sound: `breath.mp3` (four bursts that read as a cough) is deleted; `snort.mp3` is now one 0.9 s snort and plays for every breath
    cue; `breath` left the idle calls.
  - Logo: the placeholder ear monogram (`Monogram`, `Crest`, `paths.ts`, `monogram.svg`) is removed; the BSAH crest (`CrestMark`)
    takes its place on passport seals, verify certificate and seals, the schools invitation and the about fallback. The journal
    paragraph that described the ear monogram is removed. `SealStamp`: crest 72/120 units (was 54), ring text ~0.65×.
  - /tournaments: the STPCI medal is the hero (large, centred, warm rim light); the charge photo and streaks are gone. Peg run:
    the four stills ship locally (`public/media/peg-*.webp/.avif`), so the WebGL dissolve is no longer blocked by CORS (1.8 s,
    1.2 s fallback fade); the "Speed · Timing" marquee is removed.
  - /parents: `parentsRail` is the campaign ring-visit still (uniformed instructor and cadet); the lower ring plate shows the
    courtyard lesson so nothing repeats.
  - /cadets passport: `PassportBook` (CSS 3D): navy leather board with spine, page block and back board, gold-foil cover with the
    BSAH crest; scroll tilts it in, opens the cover (identity lining) and strikes the seals. No background photo. Reduced motion:
    open and still.
  - /curriculum: `BondHero` on the dark ground with a warm light behind the horse; hand and muzzle close in with scroll (`r()`),
    reduced motion still. Plain import (no `ssr:false`).
  - Not done: the owner's royal photos (IMG_4263–4279) are **not placed**. Almost all carry other photographers' watermarks
    (equine-photo.net, ForestBoys.com, Trojańska-Koch, Kwiatkowski, Hafner), so they need permission first. The gate close-up for
    the home stallion, photo-real re-edits of the curriculum cutouts and the India/World montage posters wait for Higgsfield
    credits (0.25 left).
  - Checks: lint 0 errors, typecheck, build pass; tests 336/337 (the one failure is the uncommitted fleet work:
    `FleetWorlds.tsx` names the untracked `stallion-facing-left.webp`). Screenshots at 1440×900 and 390×844 of /, the four history
    pages, /parents, /legend, /cadets, /tournaments, /curriculum, /verify.
- [x] **14 Nov 2026 · Always-dark theme removed (owner: "not what I meant").** `app/layout.tsx` no longer sets `data-theme="dark"` on `<html>`, and the viewport colour is light again (`#F3EDE2`, `colorScheme: "light"`), so the site returns to the warm ivory default (home, `/legend` and `/about` checked: body `rgb(243, 237, 226)`, ink `rgb(48, 37, 30)`). The dark token set in `app/globals.css` is untouched and still applies to `.tone-photo` sections. The theme toggle (`ThemeToggle`, `lib/theme/theme.ts`) stays deleted, so there is no switch; say if it should come back.
- [x] **14 Nov 2026 · The owner's royal Marwari photographs placed (owner confirmed the photographers' permission).**
  - 11 of IMG_4263–4279 → `public/images/royal/*.webp`: Lanczos ~2x upscale with light sharpening (no credits for an AI upscale).
    Watermarks are untouched. Content and credits are in `lib/content/royal.ts`; names are given where the mark is legible (Hafner
    Photography, Edyta Trojańska-Koch, Wojtek Kwiatkowski), otherwise "Used with permission".
  - Home: the first screen is the palace-standing photograph full screen, with crest, h1 and CTAs bottom-left on a gradient and the
    stats below it on paper. A split plate ("Raised for kings", palace-rearing) follows `Instrument`.
  - `components/film/RoyalPlate.tsx`, after the owner's "Rider Force" reference: "bleed" (cinema-height photo, words bottom-left on
    a deep night-token gradient, credit under the words so it never sits on a photographer's corner mark) and "split" (photo
    beside the words on paper). The title's first letter is a copperplate swash: Pinyon Script, self-hosted, `.t-flourish`, used
    nowhere else. Settle-in push and a text rise; still under reduced motion.
  - Placed:
    - /legend: after the journey, desert rider (bleed) and sunset rear (split).
    - /fleet: after the portrait, black rearing on sand and white at water (splits).
    - Single plates: /curriculum two horses (bleed, after the staircase), /parents calm silhouette (split, after the phone),
      /why head at sunset (bleed, after the ASCII scene), /schools hill stallion (split, after the model flow).
  - Not used: 4265 and 4267–4268, 4270, 4272, 4275 and 4279 (similar to the ones placed, or too small).
  - Checks: lint 0 errors, typecheck, build pass; tests 336/337 (the fleet failure as before). Screenshots of every plate at 1440
    and 390.
- [x] **14 Nov 2026 · Nav branding matches the owner's reference.** `components/brand/Wordmark.tsx` (`layout="bold"`) and the header block in `components/site/SiteNav.tsx` only. Crest unchanged, then BLACK STALLION (24 px bold serif, 14 px from the crest, no rule before it), one thin vertical rule, then ACADEMY OF HORSEMANSHIP on the same line (27 px bold, copper-brown `text-gold`, light tracking), all vertically centred in the unchanged cream 80 px bar; controls unchanged. Single line from 1400 px (full size) and from 1180 px (18-19 px); below 1180 px the two lines stack and step down, so nothing wraps or touches the controls at 1024, 768 or 390. Measured at 390, 768, 1024, 1180, 1280, 1366, 1440 and 1920 (no overlap, no horizontal scroll). Breakpoints are written in rem because Tailwind orders px `min-[…]` before `md:`. Lint on both files and typecheck pass; production build not re-run.
- [x] **14 Nov 2026 · Photographs from `real marwari horse images/` removed from the site (owner: "starting over").** The original folder and its 123 files are untouched (still git-ignored). Removed: the `/fleet` real-horse galleries (`components/sections/fleet/RealHorseGalleries.tsx`, `lib/content/real-horses.ts` + `.manifest.json`, `scripts/build-real-horse-gallery.py`, `public/images/horses/real/`, 42 files), the "royal" photo plates and the full-screen photo hero built on IMG_4263-4279 (`components/film/RoyalPlate.tsx`, `lib/content/royal.ts`, `public/images/royal/`, 11 files, the Pinyon Script swash font and `.t-flourish`), the plates on `/`, `/legend`, `/fleet`, `/curriculum`, `/parents`, `/why`, `/schools`, and the "See real Marwari horses" link on `/legend`. Put back as they were before the photos: the home hero (crest hero) and the `/fleet` portrait (its earlier stallion image). Media manifest regenerated (385 files). Painted `/legend` journey, campaign images, cadet and fleet illustrations untouched. Checks: lint 0 errors, typecheck, build pass; 336/337 unit tests (the one failure is another session's untracked `public/images/fleet/stallion-facing-left.webp` named in its modified `FleetWorlds.tsx`); 7 routes at 1440 and 390: no broken images, errors or horizontal overflow. Docs in `docs/marwari-scroll/` (the old briefs) left as history. Nothing committed; the removed files are all in git history.
- [x] **14 Nov 2026 · Header redesigned to the owner's luxury-editorial reference** (replaces the earlier one-line branding brief). `components/site/SiteNav.tsx`, new `SiteNav.module.css`, `components/brand/Wordmark.tsx` (`bold` = stacked lockup), `components/site/SoundToggle.tsx` (`variant="editorial"`; logic untouched), `lib/content/site.ts` (`primaryNav`, `navSearch`). Top strip: wine-red (mixed from the blood and charcoal tokens, no hex) with INTERSCHOLASTIC CAVALRY HERITAGE • STOIC LEADERSHIP • DISCIPLINE and "Hyderabad | 2026" (from 1180 px). Bar: 40 px crest, BLACK STALLION bold serif over ACADEMY OF HORSEMANSHIP in copper, copper hairline rules, five centred serif links (Academy /about, Cadets /cadets, Training /curriculum, Programs /parents, Heritage /legend; copper line on hover and under the current page), search icon (opens /command), serif Sound toggle, wine "Enrol a Cadet" button, and a compact menu icon that still opens the full Reels menu (staff sign-in lives there). Heights unchanged so no page's top clearance moves: 64 px on phones (strip hidden), 24 px strip + 56 px bar = 80 px from 768 px. The five links show inline from 1200 px; below that they lead the Reels menu (two columns on phones). Checked at 390, 768, 1199, 1200, 1240, 1279, 1280, 1440 (no overlap, no horizontal scroll), keyboard tab order and focus ring, active and hover states, Escape closes the menu. Lint, typecheck, build pass; 336/337 tests (the one failure is another session's untracked `stallion-facing-left.webp`). Not tested: Safari, a real phone.
- [x] **14 Nov 2026 · Editorial photography galleries on eleven pages (owner's brief).**
  - Audit of `real marwari horse images/` (123 files): palaces and havelis, desert and sunset silhouettes, carpet and studio
    portraits, movement (gallop, trot, rearing), training ground on the lead, stable and tack, quiet pairs, black-and-white
    head studies, adornment and keepers. Left out: three collages (6, 65, 101), two screen captures with app icons (11, 15), one
    exact duplicate (53) and near-repeats.
  - 62 photographs, none repeated: `public/images/marwari-editorial/<page>-NN.webp`. White screen-capture borders trimmed, long
    edge 1300–1800 px (small originals Lanczos-enlarged with light sharpening), WebP q82, 8.8 MB in all. Proportions are kept,
    and the photographers' marks are untouched.
  - Content in `lib/content/marwari-editorial.ts`: audit notes, titles, alt text, one attribution line per gallery, and the
    `photographers` list.
  - `components/film/EditorialGallery.tsx` follows the /cadets gallery pattern: label, two-voice headline, lede, figures with
    numeral and serif-italic caption, one credit line. There are no per-photo credits.
  - One composition per page:

    | Page | Composition |
    |---|---|
    | home | folio |
    | /legend | horizontal film strip at one height, keyboard-scrollable region |
    | /fleet | studbook, three columns with the middle dropped |
    | /science | anatomy, the eye tall at the centre |
    | /safety | ledger, sticky words with an index beside staggered photographs |
    | /tournaments | wide speed band plus four strides |
    | /curriculum | stepping cascade |
    | /parents | pair, then three quiet frames |
    | /schools | arcade of arched frames |
    | /why | black-and-white contact sheet, colour on hover |
    | /about | central plate with details around it |

  - Reveal on entering the viewport. Under reduced motion it is instant; the initial state is fixed so a figure can never stay
    hidden.
  - Checks: lint 0 errors, typecheck, `next build` pass. Tests 336/337: the failure is `/images/story/marwari/poster.webp`, the
    untracked poster from another session's in-progress /legend change. No horizontal overflow at 390 or 1440. Every gallery
    screenshotted at both widths. Console shows warnings only (pre-existing WebGL and preload).
  - Not committed: the page files also carry other sessions' uncommitted work (the earlier photo removal, the nav and the /legend
    poster).
- [x] **Session 14 Nov 2026 · /legend text on the painted parchment; Thar strip removed.**
  - Scenes 19 ("The stallion that stayed", right) and 18 ("Each registered horse carries its number", left) set their kicker,
    heading, story and note inside the painting's blank parchment on screens 1024 px and wider. The box is a `parchment`
    field on the scene in `lib/content/marwari-journey.ts` (percent of the painting) and is laid out in container-query units
    against the stage, so it tracks the painting at every width. Figures and horses stay clear. On phones the text stacks
    below the image as before.
  - "The Thar, in Pictures" (intro, horizontal strip and its spacing) removed from `/legend`; the `strip` layout is gone from
    `EditorialGallery`, and the seven unused images (`legend-01…06`, `tournaments-01`) are deleted and out of the media manifest.
  - Checks: lint 0 errors, typecheck, build. Screenshotted at 1440, 1024 and 390, and with reduced motion.

## 14 Nov 2026 · Header wordmark in the owner's lockup format

- `components/brand/Wordmark.tsx` (layout `bold`, the header's centre word): one line, BLACK STALLION in tracked caps (the
  larger word, so it reads first), then ACADEMY OF HORSEMANSHIP in bold chestnut (`text-gold`, the house accent). The crest
  stays in the bar beside it. Sizes step up with the viewport; on phones only BLACK STALLION shows (ACADEMY from 1280 px).
- Checked at 390, 768, 1024, 1280, 1440 and 1920: no horizontal overflow, and the wordmark keeps 30 px clear of the controls at
  390 px. Lint and typecheck pass. Not committed.

## 14 Nov 2026 · Header: name beside the crest, page menus restored

- The academy's name now sits directly beside the crest (`Wordmark` layout `bold`, one line). BLACK STALLION is the larger
  word; ACADEMY OF HORSEMANSHIP shows from 1700 px so the five menu words and the controls still fit on laptops.
- The five words (Academy, Cadets, Training, Programs, Heritage) open the full-screen mega menus again, three numbered columns
  each, from `navMenus` in `lib/content/site.ts`. Escape returns focus to the word; a keyboard opening moves focus into the menu.
  Moving along the bar switches menus. The word for the current section keeps a faint copper rule.
- Below 1200 px the Reels menu leads with the same five groups as disclosures, then "Ask the Command".
- Checked at 390, 1024, 1280, 1440, 1536 and 1920: nav and controls never overlap, no horizontal overflow, no page errors.
  Lint and typecheck pass. Not committed.
- `primaryNav` (another session's seven-link list in the working tree) is left untouched and is not used by this header.
- [x] **Session 14 Nov 2026 · Owner's visual pass (5 tasks, `docs/prompts/2026-11-14-visual-pass.md` on friendly-wright).**
  - `/why`: the ASCII ripple section is gone (`AsciiChild`, `components/motion/fx/AsciiRipple.tsx` deleted). In its place
    `components/sections/why/HorsePlate.tsx`: label, two-voice headline and one plain editorial plate of a black Marwari on a
    white ground (`kalaPortrait`, grade none, caption below, house `Reveal` only). New copy in `lib/content/fx-scenes.ts`
    (`whyPlate`): the screen that never notices a child against the horse that turns its ears to them. Light section.
  - `/curriculum` BondHero: fingertips and muzzle never touch. Re-measured from the cutouts' alpha: at rest (end of the scroll
    approach and the reduced-motion frame) the gap is 109 px at 1440, 78 px at 1024, 131 px at 1920 and 39 px at 390; the
    12 px breathing reach leaves at least 27 px on phones. Horse moved left, hand right (and 118vw on phones so the fingers
    and palm stay in frame); cuff in frame at 1440; head not shrunk.
  - Theme toggle: the 1fd536e "always dark" pass had deleted `ThemeToggle`, `lib/theme/theme.ts` and the boot script.
    Restored all three; the toggle sits beside Search in the editorial bar (plain icon, 44 px tall, gold focus ring). To fit
    on phones: the wordmark steps down below 400 / 380 px and hides below 360 px, the phone Sound button shows on/off only
    (the mode list is unchanged), "Sound" shows from 1024 px. Measured with the longest Sound label at 360, 390, 414, 768,
    1024, 1200, 1280 and 1440: nothing overflows. Toggle flips `html[data-theme]` and persists across reloads.
  - `/schools`: **not done.** Higgsfield balance was 0.25 credits, under the owner's 15-credit floor; no images generated,
    current campus stills left in place. Needs a credit top-up.
  - `/contact` GateBondScene: the bronze-looking black model is replaced by `touch-bay-horse.glb` (a living bay head; the
    model's own fingertips stop well short of the muzzle). Whole model in a wider window (3:2 phones, 16:10 desktop), neck and
    sleeve fade into the ground. Known: a few stray mane strands at the top-left edge of the model.
  - Checks: lint 0 errors (touched files clean), typecheck and build pass (the build was run with a free-space guard after
    the owner freed disk). Screenshotted at 1440 and 390: /why plate (light and dark, reduced motion), /curriculum (rest
    frame), /contact gate, the tops of /schools, /contact and /curriculum (top 120 px clear of the nav), nav light, dark and
    keyboard focus on the toggle (2 px outline). `npm test` and the e2e smoke script were not run.

## 14 Nov 2026 · Branch `nav-mega-menu`: navigation fixed to the owner's rules; visual pass (4 of 5)

- **Branch.** No `nav-mega-menu` branch existed; the mega menu was uncommitted work on `claude/legend-fleet-campaign`. It is
  committed here as a baseline (with the untracked files it imports: `HomeThresholds`, `desert.ts`, `home-thresholds.ts`, the
  desert and curriculum images), then the owner's prompt and navigation rules (friendly-wright `caa8489`, `fed9fbe`), then the
  other session's visual pass (`cb28208`, worktree `gifted-cohen-995b47`) with conflicts resolved in favour of the newer header.
- **One lockup.** `Wordmark` has one variant, `inline`: BLACK STALLION over ACADEMY OF HORSEMANSHIP, sized in em with a `size`
  prop (`bar` default, `custom` for the footer). The nav, the Reels menu, the console header and the footer all use it; the
  footer's hand-typed name is gone. The `bold` one-line variant (which dropped the second line below 1700 px) is deleted.
- **One numbering.** `lib/content/site.ts`: menus list numbered pages by address only; `menuLink()` takes the number and title
  from `reels` / `tools` and throws if a numbered page is given a label. Mega menus, the phone groups, `footerNav`, `legalNav`
  and `primaryNav` build from it. Heritage now reads 01, 03, 04 · 19, 22, 23 · 20, 21 (as the Reels menu); unnumbered pages
  (About, Enrol, Privacy…) show no number. The "01 / 05" menu counter is gone. The footer list shows numbers and titles
  ("06 Crisis & Cure", not "Crucible & Cure"); "Painted histories" and "Journal" left the small print.
- `tests/site-nav.test.mjs`: two new guards (every menu shows a numbered page's own number and title, once per menu; no
  positional numbering in SiteNav). Browser audit of every menu at 1440 and 390 (five mega menus, five phone groups, Reels,
  footer): every page once per menu, same number and title as `site.ts`.
- **Theme toggle** in the bar between the account icon and Sound, at every width. Click → `html[data-theme=dark]` and
  `localStorage`; survives a reload; the whole page swaps (checked on /curriculum, /why, /contact).
- **/curriculum hand** (on the head-crop layout): horse 1.5u left, hand 3u right. At rest the fingertips stop 109 px short of
  the muzzle at 1440 (78 at 1024, 88 at 1280, 131 at 1920). Phones: horse slid left (bridle and tassel in frame), hand at life
  size (66vw) so fingers, wrist and cuff show: 44 px at 390, 39 at 360.
- **/why** horse plate and **/contact** bay horse: from `cb28208`, reviewed at 1440 and 390, light and dark.
  `lib/content/covenant.ts` is unchanged (it is not affected by the gate scene).
- **/schools: not done.** Higgsfield balance 0.25 credits (floor 15). Needed: 6 campus cards + 4 curtain frames (10 stills,
  2K, Indian campus, BSAH uniform, helmets, Marwari horses).
- **Checks:** lint 0 errors (the 1,833 errors `npm run lint` prints are all in the ignored `.claude/worktrees/` checkout),
  typecheck, `npm test` 343/343. **Not run:** `npm run build` and `node scripts/e2e-smoke.mjs`: the disk had 1.9 GB free (swap
  grew to 5 GB). The running dev server serves stale server HTML (its watcher stopped after the branch rewrite), so pages show
  a hydration warning until it is restarted; screenshots were taken from the client-rendered tree.
- [x] **Session 15 Nov 2026 · The Marwar Journey film replaces the 3D films; clean stills.**
  - Owner's film (`public/video/copy_B784F36E-….MOV`, 30 s, 1080p60 HEVC, silent track) cut for the web: `marwar-journey.mp4` (1920×1080, 13 MB) and `-mobile.mp4` (1280×720, 5.8 MB), H.264 two-pass, faststart, 0.5 s fade up / 0.7 s fade down to charcoal so the loop dips instead of cutting. Soundtrack mixed in (−18 LUFS): the site's cowboy track (open-range, 5:00–5:30) with gallop, neigh, call, snort, village bed and war-drum bed cued to the shots (`lib/content/journey-film.ts`).
  - **Removed** the real-time 3D films and their renderers: `components/worlds` (Four Worlds intro + `/worlds` scroll film: valley, low-poly horse, legacy cavalry/desert scenes), `components/stallion-film` + `components/hero` + `StallionHero` (desert → village → campus pinned film on the home page).
  - **Intro** (`components/opening/IntroFilm.tsx`, mounted by `OpeningIntro` in the root layout; same boot script and session rules): plays the film once, muted, with Skip intro / Escape, Sound, a dark round Play/Pause, chapter captions; fades into the home page at the end.
  - **Home §1b + `/worlds`** (`components/sections/home/JourneyFilm.tsx`): full-screen looping film, two-voice headline, four chapter marks that seek, Sound, Play/Pause, Skip the film. Pauses off screen; reduced motion / Data Saver: poster until the visitor presses play.
  - Fixed: React reports a `<source>` whose media query does not match as an error on the `<video>`; both players now fail only on a real media error.
  - **Watermarked and low-res photos replaced** with 1920×1080 stills from the owner's film (`lib/content/film-stills.ts`, `public/images/film/`): Command banner (two watermarked photos → one palace-courtyard image), Four Ranks band (citadel gate), home curtain III and IV. `lib/content/desert.ts` and `public/images/desert/` deleted; credit lines for van Alderen, Hafner and Druz no longer needed.
  - Removed the dangling `public/video/bsah-pan-india-hub.mp4` symlink (its target was already deleted; nothing referenced it) which broke `next build`.
  - Checked: typecheck, lint, build; `npm test` 341/342 (the one failure predates this session: `hero-films.ts` names untracked `hero-rider-lesson*` files). Intro, home film, Command, Four Ranks and `/worlds` screenshotted at 1440 and 390; reduced motion and keyboard focus checked.
  - **Verification pass (same day).** An independent code review plus browser checks found and fixed: dead `/worlds` hand-over cover and
    `INTRO_REVEAL_KEY`; 45 orphaned 3D files (`public/worlds`, 9.5 MB) and `four-worlds.mp3` removed; `.MOV` masters ignored by git and
    Vercel; chapter labels no longer an `aria-live` region (a looping film re-announced them forever); sound toggles have one stable
    name plus `aria-pressed`; chapter seek is a group, not a nav landmark, and disabled on failure; the intro's 12 s load limit no
    longer removes the film after the visitor has had to press Play; keyboard Skip now hands focus to `#doctrine` (it was left on
    `<body>` because `#main` was still inert); `/worlds` poster eager with high priority; phones fetch only phone posters. A regression
    from that last change (a paused video with no poster painted black over the picture) was caught on screen and fixed: the video
    stays transparent until its first frame. Retested: intro end-to-end, Skip by click / Enter / Escape, blocked autoplay, loop wrap,
    reduced motion at 390, dark theme, no page errors on `/` and `/worlds`. Served image sizes measured at 2× DPR: nothing on the home
    page is upscaled (minimum 1.13× its CSS size; the film stills 1.2–1.33×, limited by the 1080p master).

## 15 Nov 2026 · Owner's visual pass: two horse films, the exhibit rebalanced, menus, /why, /curriculum, /contact

- **/anatomy ears (`EarStudy.tsx`, rewritten, no three.js).** The supplied clip `Black_horse_ears_animating_…mp4` (10 s, seen
  from the saddle) was measured frame by frame: frames 33-108 are one unbroken path through every state (rest → left ear out →
  both out → right out → both pricked → rest; first and last frame under a pixel apart). They are stored as 76 head-cropped stills
  (`public/video/ears/ear-00…75.webp`, 2.3 MB, loaded rest-first); the crop leaves the Gemini mark outside the picture. A canvas
  scrubs a playhead along that circle toward a target, blending neighbouring frames, so each ear turns only as the real horse
  turned it; nothing moves the whole picture. Mouse left/right of the head turns that ear, above it both prick, still for 1.8 s →
  the ears relax, leave → rest plus small real flicks; touch does the same, gentler, without blocking scroll; the four buttons
  (Ahead, To the left, The rider, Two at once) hold until the pointer moves over the picture. Black stage. Reduced motion: no
  tracking or flicks, buttons jump to their frame.
- **/anatomy and home specimen plate (`StudioFilm.tsx`, new; `Anatomy3DHorse.tsx` deleted).** The studio clip is cut to a centred
  4:3 (x 240-1680 of 1920, so the Gemini mark at x 1704-1774 is cropped out, not blurred), no audio, the last 0.75 s dissolved
  into the first for a seamless loop: `public/video/specimen-stallion.mp4` (2.8 MB), `-mobile.mp4` (0.65 MB), `-poster.webp`.
  The six points have film coordinates (`hotspots[].film` in `lib/content/anatomy.ts`). Choosing a point zooms the film box 2.2×
  toward it (clamped so the stage is always covered, aimed left of the detail panel on the home plate) while the film keeps
  playing; markers sit in an unscaled layer on the same transition so they stay on the horse. "Whole horse", Escape, the point
  again or the empty stage go back; Pause/Play and Full screen kept; Stand/Walk/Trot and orbit removed. Switch reads "Studio
  film / Archive plate". Stage is `.tone-photo` (`.tone-dark` is light since 4 Nov). Reduced motion: still poster, no zoom.
- **"One conversation. Two bodies." (`public/anatomy/dual-body.html`).** The owner's attached "Movement Laboratory" HTML was used
  as a layout reference only (owner chose this): stage column 2.5fr between two 15rem columns, so the horse plate is 848-868 px
  wide at 1440 (was ~668, about +30%); the point detail card moved under the stage. Google Fonts (Cormorant, Inter, JetBrains
  Mono: banned faces) replaced by the self-hosted Noto Serif Display, Plus Jakarta Sans and Newsreader (Newsreader copied to
  `public/anatomy/fonts/`). Every exhibit hex mapped to the role-token values, in the markup, script and compiled
  `exhibit-tailwind.css` together (the arbitrary-value class names still match); the three systems are chestnut, caramel and the
  war-beat red instead of blue, amber and scarlet; no glass or blur. Removed: the top "lab bar" (its layer chips duplicated VIEW),
  "2D WEBP ASSETS", the file-name chip, the regenerated-assets strip and its download modal (file 1.6 MB → 0.67 MB). The frame now
  reports its height to `DualBody` on every change. Note: this file also carries an earlier session's uncommitted rewrite, now
  committed with it.
- **Menus: titles only (owner chose this).** Mega menus and phone groups no longer show reel numbers (grouping by subject made them
  read 09, 14 | 12, 15 with gaps). Numbers stay in the Reels menu, footer, reel marks and end cards. `CLAUDE.md` navigation rule
  and `tests/site-nav.test.mjs` updated (new guard).
- **/why:** "The sanctuary of unpowered truth" section removed (`Monolith`, `Word`). `why.sanctuary` copy left in
  `lib/content/science.ts`, unused.
- **/curriculum hero:** head 41u → 45u and higher, hand 72.4u → 46u and lifted, scene 95svh → 108svh so wrist and cuff end above
  the bottom fade; fingertips level with and ~7u short of the muzzle (measured from the cutouts' alpha). Sleeve end dissolves on
  the hand layer (a mask on the filtered image drew a box). Hard-coded rgb() → token color-mix.
- **/contact gate:** the 3D bay model replaced by the curriculum's black head and hand (`GateBondScene.module.css`, sized in cqw,
  same fingertip gap); `covenant.ts` keeps its own models.
- **/legend text under the paintings:** cause was `.read { left: 5.5rem }` applying to the two-column detail/inset scenes. Another
  session's uncommitted edit to `journey.module.css` already scopes it; measured no overlap at 1024-2560 px, story and reading
  mode. Not edited or committed here.
- **Checks:** typecheck, lint (0 errors; warnings pre-existing), build pass. `npm test` 342/343: the failure is another session's
  uncommitted `lib/content/hero-films.ts` naming an untracked `hero-rider-lesson-poster.jpg`. Screenshots at 1440 and 390: plate,
  zoom (film still playing), ear states, exhibit, Cadets/Training menus, /curriculum, /contact, home plate; reduced motion
  (film paused, no zoom, ears jump); focus ring on the film markers. Not tested: Safari, a real phone.

### Verification pass, same day (owner asked for an independent recheck)

Rebuilt and retested everything above on a production build (`next start`) at 390, 768, 1024 and 1440 px. Three faults found and fixed:

- **Studio film, small screens:** with the camera in on the ears, the chosen point sat on top of "Whole horse" and blocked
  the tap (390 and 768 px). The buttons now sit above the markers and move to the bottom corner when the chosen point would
  be under them; a neighbouring point that would show from behind the buttons is hidden while the camera is in. Retest: a
  real click on "Whole horse" works for all six points at all four widths.
- **Ear study ground:** the stage's CSS ground was the theme's `black` token (charcoal #171513) under a canvas that paints
  #000. The stage is now #000 itself (the one place a literal black is used, at the owner's request).
- **/contact gate picture:** the neck and the sleeve ended in a visible straight edge. The frame's fade now uses eased stops
  and finishes before the sleeve picture ends.

Also: `.claude/**` added to the ESLint ignores (an agent worktree copy of the repo was being linted: 1,833 errors, none in
site code), and an unused variable and a stale comment removed from `SiteNav.tsx`.

Confirmed unchanged and passing: film loops, plays through zoom, pauses; six points on the horse; ear study follows the
pointer (left, right, above), relaxes, answers touch and the four buttons; reduced motion (film still, no zoom, ears jump,
no idle flicks, no gate animation); focus rings on every new control; exhibit uses only the three site faces and has no
removed items; mega menus and phone groups show no numbers, the Reels index runs 01 upward in order; /why has no
sanctuary section; /legend "The working hoof" and "The leap from the wall" have text beside the painting at 1100 and
1440 px. The shipped film was compared frame-for-frame with the original cropped at x = 240 (mean difference 3.7 of 255),
so the Gemini mark at x 1704-1774 is outside it. `npm run lint` 0 errors, `npm run typecheck` and `npm run build` pass.
`npm test`: one failure, `/video/hero-rider-lesson-poster.jpg` missing from the media manifest, from the hero-film work in
progress in another session. Not tested: Safari and a real phone.
- [x] **Session 15 Nov 2026 · The Movement Laboratory replaces the 3D stride lab.**
  - New `components/sections/stride/MovementLab.tsx` (content in `lib/content/movement-lab.ts`) after the owner's "Movement Laboratory"
    reference, in the house palette and faces (the reference's Cormorant / Inter / JetBrains and dark theme are not used). On `/stride`
    (h1) and `/anatomy` (h2). `components/stride` (the WebGL stage) is removed; `lib/stride` stays (tested).
  - Centre: the owner's film `Horse_and_rider_walking_video_c9663dac_1080p.mp4` replaces the reference's embedded image. Its ✦
    generator mark removed (`delogo`); frames 26–208 kept (six strides, found by frame comparison) with a stride-matched 10-frame
    crossfade, so the loop is seamless (seam difference 2.4 vs 2.0 frame-to-frame); audio dropped; `stride-lab.mp4` 2.7 MB,
    `-mobile` 1.3 MB.
  - Over the film, synced to its clock: the spine's wave, the rider's seat trace and posture line, forelimb and hind pendulums with
    live ELBOW/KNEE goniometer badges, hoof-contact ripples per footfall, six numbered part markers (buttons). Show modes, five camera
    views (three-quarter and drag tilt the stage; behind/front/above draw a plan over the dimmed film), play/pause, ±1 frame, 0.25–1×,
    the 102°/108° reference pose, a stride slider, five stage cards and footfall bars with playheads.
  - Figures are the stride model's, labelled "Illustrative … not measured on this film"; tempo and seat rate restated for the film
    (about 48 strides and 95 seat cycles a minute).
  - Checked: typecheck, lint, build, `npm test` 343/343; 1440 and 390 screenshots, no horizontal overflow, no page errors; hotspot
    spacing ≥ 32 px at 390; controls, pose, stepping, speed and part selection exercised in the browser.
- [x] **15 Nov 2026 · Owner's pass: sharper home pictures, the Marwar Journey film to the middle.** The Four Ranks band and home curtain
  frames III and IV use 2752 px originals (gallop, dustPlume, legendBahadur) instead of soft 1080p film stills (removed). The film moved
  from under the opening film to the page's midpoint (after the Studbook), 115 svh tall on desktop, with a smaller headline and chapter
  buttons; the opening film's Skip now lands on the story strip. Typecheck, lint, build, `npm test` 343/343; screenshotted at 1440.
- [x] **15 Nov 2026 · Owner's pass: one control in the Movement Laboratory, a still and sharp Command banner.**
  - **Command banner shook while scrolling.** Cause (measured, not guessed): `.teaser:hover .teaserHero img` zoomed the picture 2 % over
    2.4 s, so a cursor resting on the page made it swell and settle as the section passed under it (document-relative top moved ~7 px,
    width 1441 to 1469 px). Hover zoom and transition removed; over 344 frames of wheel scrolling under a resting cursor the picture's
    top, width and height are now each one constant value. The soft 1080p palace-courtyard frame is replaced by the `bondField`
    original (a cadet and a bay Marwari forehead to forehead; 2400 px shipped, 2752 px master), square crop on phones. It was first
    the `scienceRider` photo, which is also /science's reel picture, so it was swapped for one that only /about uses (at half width).
    Phone at 3×: 1200 px served for a 1170 px need. Desktop at 2×: the shipped 2400 px WebP is about 1.2× enlarged on a retina
    screen at 1440 wide (the 2752 px master would not be); acceptable for a soft-focus close-up, replace the file for more.
    `lib/content/film-stills.ts` and `public/images/film/` deleted (nothing left to use them); `FilmStill` type inlined in `curtains.ts`.
  - **Movement Laboratory: buttons folded into one.** The header transport (play, ±1f, three speeds, pose, readout), the Show (4) and
    Camera (5) grids, the six-button Parts list, the "View" button and the five stride-stage cards with their mini drawings are gone.
    What is left: one play button, **one "View" menu** (Show, Camera, Speed, frame step, hold the 102°/108° pose; real radio buttons,
    Escape or a tap outside closes it, it opens on the side with more room and never under the nav), the six numbered markers on the
    film, a plain "Part 01 to 06" row, and the footfall chart, which is now the only scrubber (`input[type=range]` laid over it:
    drag, arrow keys, PageUp/Down). Film is the hero; analysis panel and figures unchanged in content. Angle tags on the film are
    hidden on stages under ~610 px (the numbers are in the readout and cards).
  - Checked at 1440 and 390: no horizontal overflow, no page errors, menu inside the viewport and gutters, keyboard scrub and menu
    open/close with focus returning to the View button, visible focus ring on the chart, reduced motion (film waits paused on its
    first frame), `/anatomy` shares the lab and renders.
  - **Dark theme** (previously unchecked): the lab is fine; the Command teaser's reading column used light-theme browns that sat at
    about 1.6:1 on the dark page. It now takes the role tokens (headline voice 8.0:1, body 9.3:1, link 15.5:1, folio 6.4:1); light
    theme unchanged (6.6 / 9.0 / 10.3 / 4.6).
- [x] **15 Nov 2026 · /legend: the ivory wash removed, the old card back (owner).** The 15 Nov "paper fade" on panorama and plate scenes
  (`.sticky::after` gradient plus card-less text, which also showed a ghost of the painting under the text) is reverted to the earlier
  format: the painting in full colour with the solid reading card on its quiet side. CSS only, desktop (≥1024 px); phones were unaffected.
  Checked scenes 00 (plate) and 10 (panorama) at 1440.
- [x] **15 Nov 2026 · Opening trailer: the Marwari in seven paintings (owner's brief), in place of the video intro.**
  - `components/opening/PaintedTrailer.tsx` + `painted-trailer.module.css`, data in `lib/content/opening-trailer.ts`. About 25 s, first
    visit of a session on `/` only (same boot rules as before: never under reduced motion, Data Saver or 2G; `?intro` / `?nointro`).
    Cold open on black → 01 Marwar, 1193 → 04 Bred by law → 05 They rode into every *war* (the page's one blood word, whip-pan and
    shake) → 16 In the legends, it leapt → dip to black, 07 Then the world forgot it (colour drains to sepia, music ducks) → 08 One
    line refused to end → dissolve to 09 An 800-year lineage, handed to your child, with crest and lockup; the bars open and it fades
    over the home page.
  - Each painting is its three /legend layers in an exact 16:9 box sized to cover the screen and anchored per shot (so phones keep
    the subject and the idle rig stays registered); one GSAP timeline on the clock moves the layers at different depths. Letterbox
    bars (≤ 12 % of the height), film grain, vignette, cards on a soft dark field. Skip / Escape, Sound, Pause; focus to `#doctrine`.
  - `Subject`, `AmbientLayer` and `build` moved from `MarwariJourney.tsx` into `components/sections/legend/journey/layers.tsx`
    (shared, /legend unchanged); `Subject` gained `sheen` (off in the trailer: at phone crops the band's edge read as a seam).
  - Score: 25.4 s cut from "Epic Indian Orchestral Fusion" by vjgalaxy (Pixabay Content License), synced to the timeline (measured
    drift 0.07 to 0.11 s, also after pause/resume); site music ducked while it plays. Licence in `public/audio/LICENSES.md`, credit in
    the footer. Not done: horse effects on the cuts, and a one-tap "start with sound" when the nav sound was already on.
  - `HeroFilm` now holds while the trailer plays (it could start muted under it before). `IntroFilm.tsx` and its CSS deleted; the
    Marwar Journey video stays mid-page (`JourneyFilm`).
  - Checked: 1440 and 390 frame by frame, no horizontal overflow, no page errors; Skip by Enter and Escape, focus lands on
    `#doctrine`, `#main` no longer inert; second visit, reduced motion and `?nointro` show no trailer. `tests/opening-trailer.test.mjs`
    (shot order, length, layers on disk, cards, claims, score); `npm test` 347/347.
- [x] **15 Nov 2026 · Owner's pass: a horse in curtain III, a song and fewer buttons on the Marwar Journey film, mosaic prompts.**
  - Home curtain frame III ("Where the dust lifts.") now shows `rearing` (a Marwari rearing in dust; not otherwise on the home page)
    instead of the plain dust cloud; the line describes the picture.
  - `JourneyFilm` (home mid-page and /worlds): the four chapter pills and "Skip the film" removed; Play/Pause and Sound only (the
    chapter still shows in the label). New soundtrack on both cuts: "India Epic Cinematic Music" (Pixabay Content License) with the
    gallop bed and a neigh, replacing the bed built on the unverified "Open Range" track (`lib/content/journey-film.ts`,
    `public/audio/LICENSES.md`, footer credit).
  - `docs/prompts/mosaic-opening.md`: an eight-shot storyboard with image and motion prompts in the terracotta tile-relief style of
    the eye clip, for generating a second opening.
- [x] **16 Nov 2026 · Reel 24: `/history/marwar`, "Marwar: The Horse, the Crown & the Empire" (the British-era page), built and in the menus.**
  - The data, fact-checks and images came from an earlier session that ran out of disk before the page was written. Now:
    `app/history/marwar/page.tsx` → `components/sections/marwar-history/MarwarStory.tsx` (+ `ArchiveViewer.tsx`, `marwar.css`).
    Seven chapters, painted plates (breathing subject, light parallax), the 1818 treaty on parchment, 14 archive plates in mounts
    opening a full-record viewer (zoom, pan, ← →, Esc), the Linghem strip, the stallion film labelled "AI-generated film", credits
    index, gaps, sources, next-reel strip. Every picture names its kind. Reel 24 in `site.ts`, Heritage → The Archive, sitemap,
    cross-links from `/history/india` and `/story/rani-lakshmibai`. Media paths written out in `asset()`; manifest: this page's files.
  - Checked: typecheck, lint, 347/347 tests, production build, 1440 px title and chapter 01. Chapter rail fixed after review (it
    overlapped the chapter numbers and sat on paintings). Open: BnF plates 008–011 and IWM 006 shown with credits pending clearance.
- [x] **16 Nov 2026 · Opening film: 37.5 s of ink and parchment, from Marwar to the black stallion (owner's brief), in place of the painted trailer.**
  - Three generated clips (map of Marwar, the cavalry, the parchment court) cut into one film by `scripts/build-intro-film.mjs`
    (sources stay in ~/Downloads, not committed): order Marwar → Rajput horsemen → British-era Jodhpur → the Jodhpur Lancers → the royal
    stables → the lone black stallion. Each clip is cut into beats with its own speed (average ~78 %); gallops and the lancer's sweep
    play at real speed, the map, court and stallion carry the stretch, motion-interpolated (minterpolate MCI, no repeated frames:
    checked by a frame-difference scan). Two 0.625 s dissolves. The generator's sparkle mark (bottom right, x 0.887–0.925) is cropped
    out (owner's choice): a left-anchored 16:9 window 87 % wide, ~1.15× zoom. Light grade per clip, restrained grain, light vignette.
  - Score: the owner's "Sovereign of the Marwar" (88.8 s master; the brief said 35 s). Owner's choice: its first 37.5 s, faded over the
    last 4 s, −16.0 LUFS, muxed into the video (sound always in sync). 90 BPM: the entrance (~3.5–4 s) lands as the map rises into
    horsemen, the full percussion (20.02 s) on the lancer sweeping past the lens (20.00 s), the stallion settles on the bar at 33.36 s.
  - Files: `public/video/intro-film.mp4` (1920 × 1080, 4 Mb/s two-pass, 18.9 MB), `intro-film-mobile.mp4` (1280 × 720, 1.8 Mb/s,
    8.9 MB), `intro-film-poster.webp` (18 KB); 900 frames at 24 fps, faststart. The raw MP3 was taken out of `public/`.
  - `components/opening/IntroFilm.tsx` + `intro-film.module.css` (rebuilt from the 15 Nov video intro), data in
    `lib/content/intro-film.ts`. Light parchment frame (ink controls, no dark overlays); landscape fills the screen, portrait phones show
    the whole picture full width on the parchment field (owner's choice). Skip / Escape, Sound, Play/Pause, big Play when autoplay is
    refused, hidden tab pauses, 12 s load limit, sound fades with the picture. Same boot rules (`lib/opening/intro-boot.ts`).
  - Removed: `PaintedTrailer.tsx` + CSS, `lib/content/opening-trailer.ts`, `tests/opening-trailer.test.mjs`,
    `public/audio/music/opening-trailer.mp3` (licence note and footer credit updated). New `tests/intro-film.test.mjs` (runtime read
    from the MP4 header, faststart, size budgets, trailer gone). Media manifest: only this change's delta applied.
  - Verified in a production build (Playwright, 1440 × 900 and 390 × 844): autoplays muted, Sound/Pause/Play, the end, Skip (click and
    keyboard) and Escape all dissolve into the home page with focus on `#doctrine` and `#main` no longer inert; second visit, reduced
    motion: no film; refused autoplay: big Play. No mark in any corner frame. Known: two sources are 720p, so the desktop file is
    slightly soft on large screens; the score ends on a fade, not a cadence. Owner to give the sound one listen.
- [x] **16 Nov 2026 · Studio film on the home Instrument plate and `/anatomy`: the owner's new clip (horse_natural_movement_no_tack) replaces `specimen-stallion`.**
  - Source `public/video/stills/horse_natural_movement_no_tack.mp4`: 1344 × 768, 5.17 s (not the 10 s in the brief), with an audio track. Shown whole,
    **not cropped** (owner: the clip has no mark and is low quality, so keep it as it is); the film box is now 7:4 (`ASPECT` in `StudioFilm.tsx`),
    and the phone stage is 7:4 so the film fills it. The black bars in the source edges are hidden by the stage's existing edge fade.
  - Loop seam: the first and last frames differed (low-res frame difference 0.54 against a largest normal step of 0.46). The last 0.75 s is now
    blended into the first 0.75 s (ffmpeg `blend`), so the file ends on the frame just before its own first frame: wrap difference 0.28, inside
    the normal range (max 0.44). 106 frames, 4.42 s at 24 fps, sound removed. Files: `public/video/stallion-loop.mp4` (614 KB),
    `stallion-loop-mobile.mp4` (896 × 512, 152 KB), `stallion-loop-poster.webp`. `specimen-stallion*` is no longer used.
  - Hotspots kept (Ears, Neck, Saddle spine, Flank, Fetlock & hoof; Reins on `/anatomy`): same ids, text and behaviour; only their `film` x/y in
    `lib/content/anatomy.ts` were re-measured for the new framing. Checked all four zoom in on the point and open their detail.
  - Checked (Playwright, 1440 × 900 and 390 × 844, home and `/anatomy`): plays and loops, desktop and phone files chosen, no console errors, no
    horizontal overflow; reduced motion: paused on the first frame, no zoom. `lint`, `typecheck` pass; manifest updated (this change's delta only).
    Open: `gallop.webp/avif` edits already in the working tree fail two manifest/AVIF tests; not part of this change.
- [x] **16 Nov 2026 (later) · Owner's corrections, twenty requests in one pass** (branch `owner-corrections-1116`). Supersedes the
  `stallion-loop` entry above the same day: the owner chose a different clip.
  - **Fees:** one plan. Core Cadets ₹12,000 + 18% GST = ₹14,160 / month; onboarding kit ₹5,000 + GST = ₹5,900, once (not a tier); first
    month ₹20,060. "Sovereign Elite" and the ₹8,500 plan are gone from `pricing.ts`, the receipt, `/contact` (Preferred Tier dropdown removed;
    `tier` optional in `app/actions.ts`), the admission portal, the Terminal, `command.ts`, `lib/payments/core.ts` (+ tests) and the Blueprint.
    The schools simulator now starts at the Core fee (₹1,44,000 / year).
  - **Equipment:** body protector and leather chaps removed from the kit list, captions, alt text and docs; the `safetyKit` still is now
    `safety-helmet-gloves.webp` (vest and chaps cropped and retouched out of the original). /safety item 08 reads exactly as the owner wrote it.
  - **Schools funding:** the school finances and builds the arena; BSAH runs the programme. "You build. / We run it. You earn." Every
    "Zero CapEx / BSAH funds" claim rewritten (schools, configurator, MOU, home, Gates, Terminal, metadata). Heritage arches gallery removed.
  - **Guardian (/parents):** reel mark and old line removed; Guardian App lede; stall-cam screen → same-day session log; stall-cam reel slide →
    instructor slide; "Gentle by nature" gallery moved to `/legend`. Parent-app stall-cam promises removed site-wide (fleet's camera page stays).
  - **/cadets:** tracking overlay removed from the tent-peg card only (`track: false`). **/why:** "Ears that never stop listening" gallery and
    its six files removed. **/science:** status labels and strike-through removed; unproven claims reworded with their qualification.
  - **Navigation:** Heritage order Pratap & Chetak, Rani Lakshmibai, Horses of India, Horses of the World, Alexander & Bucephalus; Director
    added under Academy and in the footer small print; reel 17 is "The Traditional Lore".
  - **New pages:** `/director` (Saef Ullah Khan, verified facts only, empty portrait frame, the founder's letter as a draft); `/journal`
    rebuilt as The Traditional Lore (sticky four-part index Kaal / Hair Whorls / Nukra / Born to Dance, folklore vs "how we read it today",
    story index in the owner's editorial style). `/lore` and `/journal/ten-grams-of-rein` redirect (308). StallionPortrait, the unused
    CurriculumPhaseReel and `app/lore` deleted.
  - **/legend opening:** `MarwariOrigins`: title on the key painting, the owner's YouTube film (krzoNYH1Xbk) behind a click-to-load
    youtube-nocookie facade (CSP `frame-src` widened for it only), five dated moments checked against the record (the film's 1990 / American /
    "5,000 remain" errors corrected), and the academy's commitment. Sources in `lib/content/marwari-origins.ts`.
  - **Home hero film:** end card and black tail cut (ends 57.958 s, sound faded), plays once into a smoke-and-light title "The Black Stallion /
    Academy of Horsemanship" over the held frame; Replay; Skip goes to the title; reduced motion fades only. Source not recorded anywhere:
    noted in `public/audio/LICENSES.md` for the owner to confirm.
  - **Stallion film (home Instrument + /anatomy specimen plate):** the owner's "Stallion_video_generation_prompt" clip, cropped clear of the
    generator mark, 0.8 s cross-fade loop (first/last SSIM 0.97): `stallion-studio*`. Old `stallion-loop*` and `specimen-stallion*` deleted.
    Archive Plate toggle and 2D plate removed; hotspots re-measured.
  - **/anatomy hero:** the black stallion whole (ears to hooves) below the nav on a backdrop sampled from the photograph; "The / instrument."
    refined; catalogue says Black. `anatomyProfile` → `anatomy-black-stallion.webp` (the brown plate is deleted).
  - **/anatomy exhibits:** Horse & Rider study rebuilt natively (see the study notes); Movement Lab camera views (Side film, Front and Above
    loops from the owner's clips, Three-quarter still from `navy-mounted.webp`, Behind disabled "Footage to follow") and the biomechanics
    honesty audit (`docs/BIOMECHANICS_AUDIT.md`: only the stride period is measured; all joint degrees, pitch, mm and frame counts removed);
    rider plate spine re-registered C1→sacrum with a feathered curved mask, heart moved to mid-chest and resized.
  - **/verify:** the owner's seal photograph (baked-in words removed locally) behind the live headline; the duplicate SealStamp badge removed.
  - **Footer:** the stone-bridge film replaced by a heritage band on the ivory (black Marwari cut-out, motto, brass hairline); `footer-ambient*`
    deleted; tests adjusted.
  - **Blocked:** the /curriculum bridle edit and the generated Behind / Three-quarter views need Higgsfield credits (0.25 left; 2.75 per job).
    **Disk:** the Mac had under 1 GB free during this session; a production build may fail until space is freed.
- **16 Nov 2026 (evening) · review pass and the image-only replacement for /schools, /parents and /tournaments.**
  - **Checks:** lint (0 errors), typecheck, 348/348 tests and `npm run build` pass; every touched route screenshotted at 1440×900 and
    390×844 on the production server; an automated nav-clearance check found nothing overlapping the fixed bar on 18 routes.
  - **Review fixes:** focus moves into the YouTube player after Play; a click on the Horse & Rider plate no longer pulls focus back to the
    point; MovementLab clears its hint timer on unmount; "/lore" removed from the browser test scripts; /fleet's stall-cam button no longer
    promises the parent app; Behind-view files listed as knowingly absent in `scripts/media-manifest.mjs`.
  - **Images (output/imagegen/school-campus-v2, indian-horsemanship, instructor-uniform-v2, bsah-2026-masters):** three pairs of keys were
    serving byte-identical files (schoolAerial/bgPavilion, schoolArenaNight/currFormation, tournCrowd/pegAlign) and six instructor files
    repeated three compositions. Now: schoolAerial ← reel-01 aerial dusk; schoolArenaNight ← reel-02 evening session; bgPavilion ← reel-03
    pavilion; tournPodium ← reel-04 medals; new keys schoolCircuitHub (03), schoolStables (04), schoolTrainingGround (02) for the /schools
    showcase; peg run ← indian-horsemanship 01–03; bgCharge ← masters tournament-02; tournCrowd ← masters tournament-01; instructor courtyard
    and ring ← the olive-khaki v2 edits; school ring lesson ← 05 school integration. Replaced keys have no CDN id (fetch-media.sh no longer
    downloads the old pictures). Alt text updated to describe each new picture; visible captions unchanged.
  - **Restored from git** (the earlier pass had leaked campus/tent-peg frames into them, contradicting their captions and portrait slots):
    the home "Five doors" photos, the /safety and /tournaments editorial galleries, bgStable (/fleet reel card), currFormation (/curriculum)
    and the two navy instructor portraits on /cadets. Backups of every overwritten file: scratchpad `backup-images-1116`.
  - **Open:** no olive edit exists of the two /cadets portraits or of school-horse-care (Higgsfield 0.25 credits); /cadets copy still
    describes the navy uniform; parentsRail and the ring background keep palace arcades; pegLift is the older dark frame.
- **17 Nov 2026 · owner corrections: images, removals, spine and heart.**
  - **Images:** home "Campus Partnership" door ← new key `schoolPartnership` (bsah-2026-masters/tournament-04-gallop, an Indian cadet on
    a school campus); /anatomy hero `anatomyProfile` ← the owner's studio black stallion (1663×946, small star; catalogue "Black, small
    star"); /curriculum and /contact head ← the owner's plain-bridle cutout, placed so the muzzle keeps the hand's anchor (98.5% / 71.8%),
    neck feathered; /schools campus band `RING_BACKGROUND` ← masters schools-02-regulation-arena (modern school, no palace); /safety stable
    gallery ← masters safety-01…05 (`safety-bsah-0*.webp`: Marwaris in plain working tack, olive groom) with an honest credit line;
    /parents gallery slide 1 ← `bgPavilion` (the hero photo now sits directly above it) with an opt-in `shade` gradient on CinematicStoryReel.
    Originals backed up in `output/imagegen/bsah-2026-originals/1117/`.
  - **Already on disk before this pass:** the sepia gallop and the European-riders arena the owner screenshotted were replaced in eb2ba71;
    the dev server's optimised-image cache (`.next/dev/cache/images`) was stale and has been cleared.
  - **Removed:** the footer heritage band (stallion + motto) on every page; MovementLab Three-quarter and Behind views (and their still
    and disabled-option code; `lab-three-quarter*` deleted, `lab-behind` dropped from KNOWN_ABSENT); the /history/marwar AI stallion film
    (+ legend tag, credit, CSS, `stallion-portrait*`); /parents "In your pocket" phone (`PinnedPhone`, `phoneSteps`); the two navy
    instructor portraits on /cadets (instructors wear olive; headline "THE INSTRUCTOR in olive.", lede rewritten).
  - **/anatomy rider plate:** spine re-registered to C1 (757,388), C7, T7, T12, L3, S1, coccyx (622,828): the S-curve just inside the back;
    heart moved from the back to the chest (base at the 3rd costal cartilage, apex forward and down), dimmed where the near arm covers it;
    callouts, focus rings, masks and the two thumbnails updated.
  - **Checks:** lint (0 errors), typecheck, 348/348 tests, `npm run build`; 9 routes + /contact at 1440×900 and 390×844 on the production
    build with the nav-clearance check clean; section close-ups of every change; spine/heart at 1440, 768, 390; reduced motion on /anatomy.
- [x] **17 Nov 2026 (second pass) · Owner's corrections: journey film, studio films, menus, galleries, images** (branch `owner-corrections-1116`).
  - **Marwar Journey film (home + /worlds):** the village opening is gone. The owner's three Google Flow clips in order: desert, palace,
    BSAH gate (~/Downloads `Horse_running_in_desert_dba904b1_1080p`, `Horse_running_in_palaces_and_a2b0a7c5_1080p`,
    `Black_stallion_approaching_acade…_a6d51dae`). Each cropped to x 6–1694 / y 65–1015 (gate: same share) to clear the generator's
    sparkle mark, scaled to 1920 × 1080 / 24 fps, 0.6 s dissolves (no black frames), charcoal fade in 0.5 s / out 0.7 s; 28.83 s.
    `public/video/marwar-journey-v2{,-mobile}.mp4` + posters (new names: no cached village cut). Same licensed score, trimmed.
    Chapters I The desert 0 / II The palace 9.7 / III The gate 19.1; "From the desert / to the citadel gate." There is no Skip button
    to preserve: the owner removed it on 15 Nov (sound and play/pause remain). Old cuts archived in output/video-archive/1117.
  - **Studio films:** the home (and /anatomy) specimen plate plays the 5 s loop again (`stallion-loop*`, from
    horse_natural_movement_no_tack, cropped x 104–1240 to drop the dark side strips, 0.75 s blend loop, 4.42 s, no sound); hotspots
    re-measured. The /anatomy hero "THE instrument." is now the 10 s studio film (`stallion-studio*`) edge to edge at its own
    proportions, no feathered mask or backdrop gradient; title over the dark studio on desktop (shade-r), under the film on phones;
    poster only under reduced motion (TitleLoopVideo, now with an optional phone file). Catalogue coat: "Black, white blaze".
  - **Menus:** reels re-ordered from first principles with Rani Lakshmibai at 20: I Marwari, Instrument, 3D Monument; II Crisis & Cure,
    Matrix, Ledger, **Director (07, new reel)**, Studbook, Shield, Hall of Valour, Guardian, Motion Lab (12); III Citadel, Command,
    Circuit, Seal, Gate, Marwar, Pratap & Chetak, Rani Lakshmibai, Horses of India, Horses of the World, Alexander & Bucephalus,
    Traditional Lore. /worlds (The Opening) is out of every menu (page and home film stay). `reelNo(href)` in site.ts: every reel mark
    and section label now looks its number up (fixed the stale ones on home, Command, MOU); stray "REEL 04/09/10B/02B/07A" labels removed.
  - **/journal chapter bar:** solid ground; moves to the top edge while the site bar hides (html[data-nav-hidden], set by SiteNav);
    sticks only while the four chapters scroll (no longer rides over the vow).
  - **/tournaments:** "Ground covered at a gallop" gallery removed. Lift stage: `peg-lift-arena` (bsah-2026-masters/tournament-03-carry,
    the same school arena as the other stages; the sepia close-up is backed up in originals/1117b).
  - **/about:** "Dressed like a prince" (wedding finery) → "Born / of the desert." with desert photographs (legend-07, tournaments-02,
    about-05 by permission; 1_desert and 0_hero as generated studies); creed made light: "Master yourself first. Then the horse.",
    plain principles, no "-360°", no false "Reel 14" (copy in lib/content/creed.ts).
  - **/schools:** standard-tier photo → `hub-campus` (bsah-2026-masters/schools-01-master-plan: modern Indian campus), line "A sand arena
    and stables, beside the classrooms."; the caption gradient now uses the dark photo ground (it was ivory under light text).
  - Higgsfield had no credits (0.25), so no new images were generated; GPT prompts for a ground-level Lift shot and a desert set were
    given to the owner instead.
  - **Checks:** lint (0 errors), typecheck, tests, `npm run build`; production build at 1440×900 and 390×844 for /, /anatomy (and reduced
    motion), /worlds, /about, /tournaments, /schools, /journal (scrolled), /director, /history/marwar, Alexander, /safety, /command: nav
    clear, no overflow, no console errors; Reels menu shows Director 07, Rani 20, no Opening. Next.js printed a security-upgrade notice
    on build (not run; owner to decide).
- [x] **17 Nov 2026 (later) · /anatomy hero and reel order, owner's follow-ups.** The hero is the owner's black stallion photograph (anatomyProfile)
  edge to edge, not the film (the film's unused files left the manifest); the ears sat against the nav, so a 4.5vw band of studio ground now
  sits above the photo, blending into its top 5%; the line under the title steps right of the croup. Reels: The Traditional Lore moved
  beside Marwar (18 Marwar, **19 The Traditional Lore**, 20 Rani Lakshmibai, 21 Pratap & Chetak, 22 India, 23 World, 24 Alexander); numbers
  come from `reelNo()`, so every mark follows. The Heritage mega menu keeps the owner's order of histories (titles only).
  - **/anatomy hero, root cause of the cropped ears (17 Nov, later):** `SiteParallax` was enlarging the photo 10% and shifting it up. The hero
    section now carries `data-parallax-skip`, so the whole photograph shows (ears, hooves) edge to edge with no band and no fade; the earlier
    dark band and top blend were removed.
- [x] **17 Nov 2026 (later) · Journey film and ledger band, owner's follow-ups.** Film: the gate clip's first 4 s now run at half speed
  (frame-interpolated) so the arch and the BSAH sign read for ~4 s, its last 2 s trimmed; 30.8 s; `marwar-journey-v3*` (v2 removed); the
  words "From the desert / to the citadel gate." no longer show over the film (screen-reader heading only); chapter label stays.
  Home ledger band (the herd image slot): the owner's painting of a rider resting his face on his horse (`ledgerBond`, `ledger-bond.*`);
  the sunset herd (`gallop`) stays on disk and in media.ts, unused.
- [x] **17 Nov 2026 · Intro film "The Lineage" (Remotion, `video/`), storyboard and 720p draft.** Own `package.json` (Remotion
  4.0.544), so the site's dependencies are unchanged. 60 s, 1920×1080, 30 fps, ten scenes built only from the site's approved
  artwork (history b/s/f layers, the Pratap painted bands, sh01 parchment, the official stamp crest, the bondField photo) and the
  site's own headlines and place labels. Techniques: depth layers on one camera per scene, turbulence-torn ink-bleed reveals,
  two-voice titles on an arc, silhouette occluder wipes, the world scene shrinking into its medallion on the map, paper and film
  grain, vignette. `npm run stills` / `npm run render`; see `video/README.md`. No sound yet: a licensed score is needed.
- [x] **17 Nov 2026 (later) · Intro film finished, /film page, "Intro film" in the navigation (owner).** Score: "Desert Rajasthan Folk
  Music" (alex-morgan, Pixabay Content License) with CC0/licensed horse sounds, about -14.6 LUFS (`video/scripts/mix-audio.sh`).
  Final 1080p render with sound; web cuts `public/video/the-lineage.mp4` (20 MB) and `-mobile.mp4` (6.8 MB, 720p) and posters.
  New page `/film` (16:9 frame, native controls, never autoplays; chapter list that jumps the film and links each scene's page;
  the film stays in view beside the chapters on wide screens). One `introFilm` entry in site.ts, shown in the Academy and Heritage
  menus, the menus' foot, the Reels menu (from 640 px; phones have it in the groups) and the footer; sitemap updated. Checked at
  1440 and 390: menus, reduced motion (paused until pressed), keyboard focus, no console errors; lint, typecheck, build, 348 tests.
- [x] **17 Nov 2026 (later) · /legend: "Trust · Gentle by nature" gallery removed (owner).** The five-photograph section (mare and foal,
  nose to nose, an old friend, stillness, evening) is gone from the foot of /legend: usage in `app/legend/page.tsx` and the `legend`
  entry in `lib/content/marwari-editorial.ts`. The files `public/images/marwari-editorial/parents-01..05` stay on disk, unused.
  Checked at 1440 and 390 (the page now ends with the Traditional Lore link and sources, then the footer; no overflow, no console errors).
- [x] **17 Nov 2026 (later) · The Lineage is the website's first-visit intro (owner: "add this as website intro and remove the current one"); CI smoke test fixed; images and 3D load lighter.**
  - **Intro:** `lib/content/intro-film.ts` now points at `the-lineage.mp4` (20 MB, 1080p) and `the-lineage-mobile.mp4` (6.8 MB, 720p), 60 s, with a plain-parchment poster
    `the-lineage-intro-poster.webp` (22 KB). It replaced the 37.5 s "From Marwar to the black stallion, in ink" film, whose three files (29 MB) were removed;
    `tests/intro-film.test.mjs` now expects 60 s. The footer credit follows `introFilm.music` ("Desert Rajasthan Folk Music", alex-morgan, Pixabay Content License).
    On landscape screens narrower than 16:9 (laptops) the overlay now shows the whole picture with thin parchment bars instead of cropping its sides (`intro-film.module.css`).
    I first swapped the *hero band* film under the doctrine screen by mistake; that was reverted (the band is the owner-supplied rider-lesson film again, `OPENING_FILM`).
  - **CI:** the browser smoke check "hero: the opening film follows the doctrine screen" named `hero-marwar-desktop.mp4`, which the home page stopped using on 16 Nov; it now
    checks the rider-lesson film (`scripts/e2e-smoke.mjs`). 19/19 pass.
  - **Speed** (measured on a cold cache with Playwright, 10 Mbps / 100 ms): `/opening/*` (the loader mask and six paintings, about 530 KB on every first view) had no
    cache header (max-age=0), now a day like the other media folders (`next.config.mjs`); the home story strip loads the AVIF twin (214 KB, was 514 KB WebP);
    `/cadets` no longer downloads the 1.1 MB uniform model and the 3D library at page load (they start 1.5 screens before the viewer; `UniformViewer.tsx`; 4.5 MB to 3.1 MB on
    first view); posters are WebP (`/film` 319 KB to 99 KB, home band 255 KB to 110 KB). Tried and dropped: a `preload` hint for the statue model (no measurable gain, 1 MB wasted for
    visitors who do not use the 3D view). Not done: responsive image sizes for the 97 stills (all 1792 px; a larger job).
  - Checked: lint (0 errors), typecheck, build, 348 tests, 19/19 browser smoke tests; screenshots at 1440 and 390.
- [x] **17 Nov 2026 (evening) · The Lineage also plays in About; loader preload fix** (branch `owner-corrections-1116`, merged with `main`, which
  had already made The Lineage the first-visit intro; this branch's duplicate intro swap was dropped in favour of main's). New
  `components/sections/about/LineageFilm.tsx` on `/about` between the title card and the Mandate letter: the same 60 s film, muted autoplay in
  view, pause off screen, controls under the picture, poster only under reduced motion or Data Saver. Loader: the running-horse mask image was
  preloaded without `crossorigin`, so the browser fetched it twice (console warning); `lib/opening/boot.ts` now preloads it in CORS mode.
  Checked at 1440 and 390: intro plays and hands over to the home hero; the loader horse, hero film, "Before the saddle, the horse" photo and
  all 39 home images load locally. **Open:** the owner's report that "the horse" on the home intro does not load could not be reproduced
  here; needs the exact section or a production URL.
- [x] **17 Nov 2026 (late) · Films follow the sound switch; production redeployed** (owner). The opening film (intro) and the home hero
  film now play with their sound when the site's sound switch is on and muted when it is off (`lib/audio/film-sound.ts`). Browsers
  block sound before the first interaction, so on a first visit the film starts muted and its sound comes in at the first click,
  tap or key press; the film's own Sound button still overrides. Intro fade-out volume clamped (it threw at 1.00014 on skip).
  **Cause of the "missing" poster and Lineage film on the live site:** the Vercel project is not connected to GitHub, so pushes to
  `main` never deploy; production was 16 h old and lacked those files. Deployed from a clean checkout of `main` with the CLI.

- **17 Nov 2026 · technical audit (branch `audit-1117`, worktree `../blackstallion-website-audit`; other sessions were editing the
  main checkout, so the work was isolated there; nothing deployed or pushed, the live database untouched).**
  - **Runtime:** the home hero film could mark itself "failed" behind the 37.5 s opening film (its 12 s first-frame limit ran from
    mount) or when a skipped phone `<source>` reported an error; and a refused `play()` (iOS Low Power Mode) ended on "film unavailable"
    with Play disabled. The limit now runs only while the browser is actually playing; refused play waits for the visitor's Play.
    Opening-film timers cancel on unmount; the boot failsafe announces itself; a press on the opening film's Play/Sound/Skip no longer
    starts the 28 MB site score under the film's own soundtrack. Hydration mismatches fixed: the lead form's date `min` (build-day UTC at
    prerender; now the visitor's local date, in the browser) and `/statue?ch=` (chapter read during render). FilmImage retries when its
    `name` changes. The loader silhouette is preloaded in CORS mode (used as a CSS mask, it downloaded twice).
  - **Security (code):** staff MFA on by default in production (`STAFF_MFA_REQUIRED=0` opts out); a new password needs a reset link or
    sign-in within 10 minutes (verified `amr` claims) and is rate-limited per account; e-mail links use `NEXT_PUBLIC_SITE_URL` or the
    Vercel-set URL, never a forwarded header; the rate limiter, lead action and verify lookup read the one `supabaseConfig()`;
    `/dev/rigs` 404s in production; `lib/supabase/admin.ts` is `server-only`.
  - **Security (database, NOT applied):** `supabase/live/migrations/20261117001800_authenticated_read_hardening.sql` closes the open
    signed-in reads (achievements, session skills, horses with microchip and stall CCTV, hub revenue share and contact). Apply after
    001200; rollback and replica tests included (`tests/run.sh`: 439 passed, 0 failed). See `supabase/live/HARDENING_NOTES.md`.
  - **Dependencies and deployment:** Next 16.4.2 → 16.4.6 (GHSA-mfr8-8qww-v76h); `npm audit`: 0 vulnerabilities. ~190 MB of tracked
    models and films that nothing requests are left out of deployments (`.vercelignore`, files kept). The 7.3 MB legend-sand PNG is
    served as its 0.5 MB WebP. A Vercel build with `NEXT_PUBLIC_LOCAL_MEDIA=1` now fails instead of shipping 404 stills. `/gallery` in
    the sitemap; `.playwright-mcp/` ignored. The e2e hero check now expects the rider-lesson film (the Marwar cut was retired in 0678965).
  - **Checks:** lint 0 errors (16 warnings: QA scripts and two `<img>`), typecheck, 352/352 tests, production build;
    `scripts/e2e-smoke.mjs` 19/19 (46 routes, no page errors or CSP violations); `scripts/e2e-media.mjs` 60 page views, 459 media files,
    0 problems, none of them excluded from deployment; 19 Chrome checks (opening film, Sound, Skip, Escape, 14 s hold, autoplay refused,
    reduced motion, `?nointro`, hydration on 8 views, date min, `/statue?ch=3`, `/fleet` and `/statue` WebGL models at 1440 and 390,
    phone menu lockup, keyboard focus). Playwright: the npx 1.66 alpha matches the cached Chromium 1254; films need Google Chrome.

- **18 Nov 2026 · technical audit, second pass (branch `audit-1118`, from `owner-corrections-1116`; nothing pushed, deployed or
  applied to the live database).**
  - **Merged `audit-1117`** (the 17 Nov audit had never reached this branch): staff MFA on in production, recent sign-in before a new
    password, platform origin for e-mail links, Next 16.4.6, hydration and film fixes, signed-in read hardening (not applied).
    Conflicts kept The Lineage intro and its sound hook; sitemap lists `/film` and `/gallery`; media manifest regenerated.
  - **Security and backend fixes** (`docs/SECURITY_AUDIT.md` S19–S23): media delete checks every step and never touches the media
    library; one pending payment order per application, stale orders retired, a race reuses the winner, and migration
    `20261118001900_payment_order_guard.sql` (NOT applied; replica-tested) flags a second paid order as `paid_duplicate`; webhook
    refuses oversized bodies before reading; MFA enrolment needs AAL2 once an authenticator exists; activation reports a failed
    role copy; `.invalid` sign-up addresses refused; proxy keeps refreshed cookies on its redirect and matches public paths
    exactly; the deep health check reads the `NEXT_PUBLIC_` Supabase names too.
  - **Accessibility:** one visible `h1` and unique ids on `/anatomy`, `/gallery` and the sign-in page (no visual change).
  - **Checks:** lint 0 errors, typecheck, 369/369 tests, build, e2e 19/19 (installed Chrome via `BSAH_E2E_CHANNEL=chrome`),
    104-run route sweep at 1440/390, media crawl 382 files 0 problems, opening film cold (skip, Escape, natural end, reduced motion),
    replica 456/456 and 214/214, `npm audit --omit=dev` 0. Details in `docs/TEST_RESULTS.md` §0.
  - **Deploy prerequisite:** this branch requires an authenticator code for staff in production. Enable TOTP in Supabase Auth
    before deploying it, or set `STAFF_MFA_REQUIRED=0`, or the console cannot be opened. Canonical findings table:
    `docs/SECURITY_AUDIT.md` (S1–S26); `docs/security/SECURITY-AUDIT.md` is the 4 Nov F-series record.
  - **Open, owner:** apply 001200, 001800 and 001900 (approval); enable TOTP in Supabase Auth; S8 seed accounts, S9 key rotation,
    S11 Turnstile, S13 backups, S24 direct `submit_lead_v2` calls, S25 refund dedupe; a signed-in admin test against a
    non-production database. Unused owner-supplied components keep `ogl` and `@splinetool/react-spline` installed (not removed).
- **18 Nov 2026 · merged to `main`, pushed and deployed (owner's go-ahead), then independently reviewed.** `main` was
  fast-forwarded to `audit-1118` (`aa00f50`), pushed, and Vercel deployed it; the live site was probed (headers, admin
  redirects, webhook refusals, open-redirect, secret scan of the public JS). Two independent reviewers (security, correctness)
  then read `5e7d131..991203e`; each finding was checked against the code first.
  - **Fixed:** refunds are applied once per signed refund id, not per unsigned event-id header (S25); a capture after a full
    refund is the live payment, not a duplicate (S28, migration 001900, still not applied); account activation and MFA
    enrolment no longer fail open (S29); stale MFA comments; a dead heading ternary on `/admin/login`.
  - **Corrected:** S16 is *partly* fixed: the second factor guards the console only. RLS does not check `aal`, so a stolen
    staff password still works against PostgREST directly (**S27, High, open**: needs a decision with the operations apps).
  - **Rejected with evidence:** re-activation is not blocked (the RPC only sets the role, so activating again retries);
    `crossOrigin` on effect audio does not change behaviour (a non-CORS file routed through Web Audio was silent before too);
    `VERCEL_URL` fallback only applies if Vercel stops exposing `VERCEL_PROJECT_PRODUCTION_URL`. Residual low items: S30.
  - Checks: lint 0 errors, typecheck, build, `npm test` 372/372, replica 460/460.
- [x] **17 Nov 2026 (later) · Owner corrections: the illustrated film is back (on /about), the hero band no longer says "unavailable".**
  - The Lineage stays the first-visit opening. The 37.5 s illustrated film "From Marwar to the black stallion, in ink" (and its score
    "Sovereign of the Marwar") was restored and now plays on /about after the letter (`components/sections/about/IllustratedFilm.tsx`,
    `illustratedFilm` in lib/content/intro-film.ts); the footer credits both scores.
  - The black-horse film in the band under "Who we are" stays. Its bug: the 12 s load watchdog in `HeroFilm.tsx` started at mount, so while the
    first-visit intro held the band paused (preload="metadata" never reaches HAVE_CURRENT_DATA), it marked a healthy film "The film is
    unavailable". The clock now starts at the first play attempt. New browser smoke check: intro held over 12 s, skip, the band is not failed.
- [x] **22 Nov 2026 · The intro opens with the 10 s black-horse film and cuts straight to The Lineage (owner: "put back the old horse, 10 seconds,
  black, and cut it fast so it won't be like a fade animation"; asked: the 10 s black horse video, before the intro).**
  The clip is the 10.0 s black Marwari stallion film that was chapter 07 of /history/marwar until 17 Nov (recovered from `083bacb^`), cropped to
  1120 x 720 to drop the generator's corner mark, silent: `public/video/intro-horse.mp4` (0.6 MB), `-mobile.mp4` (0.2 MB), `-poster.webp`
  (`openingHorse` in lib/content/intro-film.ts). `components/opening/IntroFilm.tsx` stacks two videos: the horse plays on a black stage while
  The Lineage loads (paused) underneath; when the horse ends the second video is made visible in the same frame (`.video[data-hidden]` has no
  transition). Measured frame by frame at 1440 and 390: exactly two states, horse visible then The Lineage visible at 0.01 s, overlay opacity 1
  throughout. Skip, Esc, Sound and Play/Pause work in both parts (sound choice carries over); one progress bar spans the 70 s. The end of the
  intro still dissolves into the page (not asked to change). Fixed on the way: React reports a skipped `<source>` as a video error, so the
  horse's error handler checks for a real failure before cutting. Tests: intro-film.test.mjs (clip 10 s, faststart, budgets, no transition rule),
  new smoke check (horse first, then film phase with no transition). `/history/marwar` is not changed.
- [x] **26 Nov 2026 · New stallion film on the home Instrument plate; the Lineage's last scene changed (owner).**
  - **Plate film** (home "The Instrument" and the /anatomy specimen plate, `StudioFilm`): the owner's new clip (`marwari_stallion_loop_720p`, 10 s) replaces
    `stallion-loop*`: cropped to 1064 x 720 (x 120 to 1184) to frame the horse, sound removed, last 0.6 s cross-faded into the first (9.46 s; loop seam 0.89 against
    0.3 between normal frames), phone cut 798 x 540, poster. The six hotspot points were re-measured for the new horse (`film` coordinates in `lib/content/anatomy.ts`)
    and `FILM_ASPECT` is 1064/720. Checked on a production build at 1440 and 390: the film plays and loops, and every point sits on its part of the horse.
  - **The Lineage, last scene** (`video/src/scenes/scenes.tsx`): the bondField photo is replaced by the cadets with their black Marwari (`images/academy-uniforms/stable-care.webp`),
    and the line "From ancient saddle to modern character" sits under "Eight hundred years, handed to your child." Re-rendered at 1080p; the soundtrack is unchanged;
    `public/video/the-lineage*.mp4` and posters rebuilt with `video/scripts/finish.sh` (still 60 s, 20 MB / 7 MB). Checked: lint (0 errors), typecheck, build, 350 tests, 21/21 browser checks.
- [x] **27 Nov 2026 · Home hero copy replaced (owner's text, same format).** The first section (crest) now reads: the quote "Five hundred kilograms of living power teaches
  what no classroom can: stillness commands strength." above the unchanged doctrine headline; two paragraphs ("A structured, syllabus-driven equestrian and character academy…"
  and "Built for ambitious young cadets…"); the buttons "Watch the Legend" and "Find Your Campus"; then the three pillars (01 The Horse, 02 The Riding, 03 The Self) and one
  line each For cadets, For parents, For schools. Copy in `hero` in lib/content/home.ts (`quote`, `sub`, `audience`, `pillars`, `forWhom`; `stats` is kept because
  AcademyStats still reads it), markup in `components/sections/home/Hero.tsx`, styles in `Hero.module.css` (light and dark). Checked at 1440 and 390: no overflow, h1 unchanged.
  Claims to confirm before launch (owner's wording, kept as given): "Certified safety gear", "ex-cavalry supervision", "zero operational headache", "STPCI/EFI competitive pathways".
- [x] **28 Nov 2026 · Site Architectural Cleanup (owner's blueprint PDF, pre-boardroom consolidation).** Owner's decisions: adopt the PDF ranks and fifteen
  pillars site-wide; ₹12,500 + GST everywhere (payments included); publish the PDF claims as written; Equine Welfare and Mokila HQ as sections, not routes.
  - **Index (was "Reels").** Acts renamed: I The Horse & Lineage, II The Cadet & the Arena, III Campus Partnership & Command (no more duplicate "Citadel").
    Pages renumbered 1–24 in the PDF's order (Marwar Heritage is 01); `indexAnchors` + `indexFor()` in `lib/content/site.ts` add the unnumbered entries (Equine
    Welfare & Ethics, the 15-Pillar Character Map, the Interactive Yield Calculator, The Citadel · Mokila HQ). Page marks read "CHAPTER nn / 24"; `ReelMark` takes
    the act from site.ts by number. Stale hard-coded reel numbers removed (Matrix, fleet portal, legend labels); in-page "REEL 0n" slide labels are "SCENE 0n".
    `tests/site-nav.test.mjs` asserts each page appears once in the Index; `scripts/e2e-smoke.mjs` clicks "Index".
  - **Emails.** Three public inboxes: contact@ (General & Press), partners@ (School Trustees & Principals), parents@ (Parents & Cadet Admissions). boards@
    replaced everywhere; privacy@ stays on /privacy only.
  - **Home = eight sections** (`app/page.tsx`): Hero (stats strip and its 25–30% removed) · NEW `HomeDifference` · the stallion with six new pins (`lib/content/anatomy.ts`:
    Lyre Ears, Poll & Crest, Withers & Back, Chest & Shoulder, Flank & Barrel, Hocks & Hindquarters; measured on the plate film) and an "Open the full-screen
    anatomy explorer" CTA; the Full screen button now shows wherever the browser supports it · Doors (PDF copy) · NEW `HomePassport` (four ranks, passport,
    Welcome Kit) · NEW `HomeCircuit` (STPCI/EFI band) · Command Terminal seeded with the seven-question bank (`homeQuestions`) · Finale (Enrol a Cadet / Partner
    Your Campus / Schedule an Inaugural Showcase). Removed from home and deleted: StoryStrip, CrisisCure, LedgerAscent, Studbook, HorseFirst, HomeConvert
    (verifier, standings, shield), HomeChronicle, AcademyStats; intermissions, FirstRide, the home gallery and curtain left the page.
  - **Moves.** Desert film → /history/marwar (after the legacy chapter). Root cause of the black box: `marwar-journey-v3*` were H.264 High 4:4:4 (yuv444p);
    re-encoded as `marwar-journey-v4*` (yuv420p, CRF 20/23, faststart), `poster` on the <video>, frame watchdog, intro-aware hold. "Five doors" → /fleet; NEW
    `WelfareEthics` on /fleet (#welfare); hub map → /tournaments; Mokila HQ block + the three inboxes on /contact (#hq; address marked SAMPLE, to be confirmed).
  - **Calculator** (/schools#calculator): one active-cadets slider (step 1); `schoolShare()` in `lib/content/schools.ts` applies 25% up to 75 active cadets,
    30% from 76, on ₹12,500 base tuition (GST and kit excluded); tier cards light up; every "25–30% of gross tuition" line rewritten. `tests/school-share.test.mjs`.
  - **Content.** Ranks Squire / Outrider / Cavalier / Sovereign Cadet (ids unchanged for the database); pillars 14 Stoic composure & breath regulation and
    15 Equine stewardship; Welcome Kit contents in `pricing.ts`; four academy lore chapters (V–VIII) on /journal; seven PDF Q&As first in `command.ts`;
    claims ledger rows added (Blueprint Part 9); page titles aligned with the Index.
  - **Not done / to confirm:** Mokila HQ street address; the Supabase media bucket needs `node scripts/upload-media.mjs` for the v4 films if
    NEXT_PUBLIC_MEDIA_BASE_URL is set in production; the homepage stallion is a studio film with pins, not a 3D model (the copy no longer says "3D").
  - Before/after screenshots: `docs/screenshots/2026-11-28-cleanup/`.
- [x] **29 Nov 2026 · 3-Act Chapters Directive + Act I & Traditional Lore Directive (two owner PDFs).** Checklist with every item:
  `docs/CHAPTERS_DIRECTIVE_CHECKLIST.md`.
  - **Chapters (supersedes the 28 Nov Index).** Trigger and drawer read CHAPTERS; 18 chapters, exactly six per act (I The Lineage &
    The Horse · II The Cadet & The Arena · III The Citadel & Command). `lib/content/site.ts`: `reels` (18, with `badge`), `subpages`
    (merged pages keep their address and show their chapter's number via `reelNo`/`reelFor`), menus accept sub-pages by address.
    New pages: `/icons-of-valour`, `/horses-of-india-and-the-world` (`ChapterHub`), `/sovereign-ledger` (roll of honour, ModelFlow,
    the yield calculator, which left /schools); `/traditional-lore` redirects to /journal. Drawer fits 1366–1536 px (28 px gap,
    clamp(1.05rem,1.35vw,1.35rem) titles), identical 3D MODEL / 3D POSE / BOARD BRIEF pills; footer lists the 18 chapters by act.
    Mokila removed (Hyderabad registered headquarters). Tests: six per act, 01–18, footer = chapters.
  - **Chapter scenes** (`components/sections/chapters/ChapterNote`): Hall of Valour pathway (meets, varsity colours, STPCI/EFI),
    Circuit showcases & bootcamps, Director's ex-cavalry leadership, Monument → seven-point study (a 7th pin, Fetlock & Hoof, on
    /anatomy#study). Five Doors moved to /schools; the Command Terminal joined /contact; Studbook welfare adds workload caps.
  - **Act I fixes.** /legend: YouTube embed removed; `MarwariFilm` plays the self-hosted Marwar Journey (v4) with a studio poster
    and gold controls; pills HISTORICAL TIMELINE / ILLUSTRATED CHRONICLE; "The tips touch." plate top-anchored (`focus: "top"`);
    per-card status/caveat notes removed (folklore scenes keep one mark); the act rail shows only from 1600 px (the foot bar below).
    The desert film left /history/marwar (it now plays in Chapter 01). /journal: "The Unwritten Scripture of the Stable" manifesto
    above the tabs; pillars V–VIII (Devman & Panchkalyan, The Loyalty Vow, The Revaal Gait, Neza Bazi) verbatim; the 28 Nov academy
    lore kept as "From the saddle"; the tab bar always sits below the header on a solid ground.
  - Header: the five menu words get breathing room (smaller gap, padding before the controls; the word "Sound" hides at 1200–1365 px), checked at 1200–1536 px.
  - Checked: lint (0 errors), typecheck, 380 unit tests, build, 21/21 e2e; the /legend film decodes frames (no YouTube iframe).
  - Screenshots: `docs/screenshots/2026-11-29-chapters/` (drawer at 1366/1440/1536/390; every touched route at 1440/390).
- [x] **29 Nov 2026 · Final review, link map, security pass (before merging PR #27).**
  - Link map: `docs/LINK_MAP.md`, from a crawl of a production build (62 pages, 0 broken links, 0 missing anchors); sitemap now
    lists /icons-of-valour, /horses-of-india-and-the-world, /sovereign-ledger and /motion-lab.
  - Security (npm audit: 0 vulnerabilities; no critical/high findings): visitor text in the staff email subject is stripped of
    control characters (tests/email-subject); youtube-nocookie left the CSP frame-src. Open, for the owner: `submit_lead_v2` is
    executable by the Supabase `anon` role (a DB migration and a server-side key would close it; not changed here).
  - Review fixes: footer act columns aligned; /anatomy says seven points; the header stays while the lore tab bar is stuck;
    /legend act links in the foot bar below 1600 px (keyboard and screen readers); film sources line, contained studio poster,
    source-error handling and aria-live caption; chapter numbers from `reelNo`; "Index"/"reel" leftovers; `aria-current="location"`
    for a chapter on its sub-pages; `ChapterNote` has three layouts (columns, split, ledger) so none is used more than twice.
  - Checked: lint (0 errors), typecheck, 382 unit tests, build, 21/21 e2e, focus rings on new pages, reduced motion.
- [x] **29 Nov 2026 · Owner's directives: Chapter 02 (/anatomy), Chapter 05 (Icons of Valour), Chapter 06 (Horses of India & The World) and the
  18-chapter navigation.** Three PDFs from the Founder & Executive Chairman, applied as targeted fixes (nothing rebuilt; approved designs kept).
  - **Navigation → 18 chapters, 3 acts** (`chapters` in lib/content/site.ts; Acts II/III mapping agreed with the owner's developer on 29 Nov):
    I · The Lineage & The Horse: 01 The Marwari (/legend, /history/marwar), 02 The Instrument, 03 The 3D Monument, 04 The Traditional Lore,
    05 Icons of Valour (Lakshmibai, Pratap & Chetak, Alexander & Bucephalus), 06 Horses of India & The World (India, World).
    II · The Citadel: 07 Crisis & Cure, 08 The Matrix, 09 The Ledger (+ Motion Lab), 10 The Director, 11 The Studbook, 12 The Shield, 13 The Hall of Valour.
    III · The Ledger: 14 The Guardian (+ The Command), 15 The Citadel, 16 The Circuit, 17 The Seal, 18 The Gate.
    Every page takes its chapter's number; the header trigger reads CHAPTERS (drawer: acts → chapters, extra pages listed under their chapter
    without numbers); the footer lists the 18 chapters once each; marks read "ACT I · THE LINEAGE & THE HORSE • CHAPTER 05: ICONS OF VALOUR"
    (`ReelMark`, act taken from the chapter). Visible "reel" wording became "chapter" (404, error page, "Begin at chapter one", Marwar's next
    link, Command, Matrix, Studbook labels); in-page slide counters read "SCENE 01…". Footer and drawer channels: contact@, parents@, partners@
    (boards@ stays on the school forms); footer reads "Registered headquarters: Hyderabad, Telangana, India". No "Mokila" anywhere (test).
    Redirects (308): /lakshmibai, /pratap-chetak, /alexander-bucephalus → their /story/… pages. CLAUDE.md navigation rules rewritten for chapters.
  - **/anatomy:** hero anchor line ("Before a cadet guides five hundred kilograms…"); visible citations removed (movement-lab focus lines and
    sources line, the Ears evidence cite, the Matrix plate cards; provenance kept in code comments, the Matrix "view the study" modal keeps its
    references); Coat/Muscle/Skeleton pins retitled with the owner's headings plus an italic role line (e.g. "Ears & Poll · Attentive Focus"),
    a new Coat pin "Hocks & Hindquarters", Skeleton now Skull & Jaw, 7 Cervical Vertebrae, Withers, 18 Ribs & Thoracic Spine, Lumbar & Pelvis,
    Foreleg & Knee, Hind Limb & Hock; docked notes on phones keep a fixed floor (no layout jump); movement-lab cards cut to 2–3 sentences
    and the stride scrubber seeks once per frame; ear stills fit 90% of the stage so the lyre tips never touch the frame, "To the rider",
    "rotate up to ~180° independently"; new closing strip "Three lessons from the Instrument" above the footer.
  - **Icons of Valour + Horses of India & World:** "Sources and notes" boxes and Alexander's per-room source lines no longer render (kept in
    content as the record); "Continue the lineage" above "More painted histories" (Alexander's footer too); India/World scene titles in title case
    (index and plates match by construction); stale link labels fixed ("Ten roads…", "twelve rooms"). New `CovenantBlock`
    (components/history-scroll/CovenantBlock.tsx, copy verbatim in lib/content/history/covenants.ts): 4 px champagne-gold left rule, gold
    uppercase kicker, serif heading, one CTA — The Jhansi Mandate, The Chetak Covenant, The Bucephalus Lesson, From Ancient Indian Trails to
    the BSAH Arena, Global Horsemanship, Grounded in Cadet Discipline.
  - **Not found in the code (reported, nothing to change):** "Vivid & Alive" and "albony" headings; "(Clayton, 2004)" / "(Clayton & Hobbs,
    2017)"; the caption "overwatching a avenue" (the live caption reads "remembered in bronze"; the statue image has no printed text);
    catalogue BSAH-002 (the page shows BSAH-0912, left as is). The plates' printed labels (e.g. "Ribcage & Flank", "Skull & Mandible") are
    part of the artwork and differ slightly from the new pin titles.
  - Claims to confirm before launch (owner's wording, kept as given): "ex-cavalry discipline", "the same four Sovereign ranks",
    "STPCI and EFI championships", "certified arena safety".
  - **Directive → where it lives** (traceability, checked before merging PR #28):
    | Directive part | Status | Where |
    |---|---|---|
    | Ch 02 P01 hero anchor line | Done | `components/sections/anatomy/AnatomyScenes.tsx` (AnatomyTitleText) |
    | Ch 02 P01 remove raw citations | Done | `lib/content/movement-lab.ts`, `lib/content/anatomy.ts` + `NodePanel.tsx`, `public/anatomy/matrix.html` |
    | Ch 02 P01 metadata strip (BSAH-002) | Not in code (page shows BSAH-0912) | `AnatomyScenes.tsx` `catalogue` |
    | Ch 02 P02 Coat / Skeleton / Muscle pins | Done (owner's titles + role line; "Vivid & Alive", "albony" not in code) | `lib/content/anatomy-study.ts`, `HorseRiderStudy.tsx` |
    | Ch 02 P03 movement lab copy + scrubber | Done | `lib/content/movement-lab.ts`, `components/sections/stride/MovementLab.tsx` |
    | Ch 02 P04 ear placement, framing, ~180° | Done (already after "A Light Touch") | `EarStudy.tsx`, `AnatomyScenes.tsx`, `lib/content/anatomy.ts` |
    | Ch 02 P05 Three lessons strip | Done | `app/anatomy/page.tsx`, `instrumentLessons` in `lib/content/anatomy.ts` |
    | Ch 02/05/06 CHAPTERS header, 18-chapter footer, no Mokila | Done | `lib/content/site.ts` (`chapters`), `SiteNav.tsx`, `Footer.tsx`, `components/film/Marks.tsx`, `tests/site-nav.test.mjs` |
    | Ch 05 P01 strip sources boxes | Done | `components/history-scroll/Scene.tsx`, `AlexanderExhibition.tsx` |
    | Ch 05 P01 statue caption typo | Not in code (caption "remembered in bronze"; image has no text) | `lib/content/history/lakshmibai.ts` |
    | Ch 05/06 "Continue the lineage" | Done | `HistoryPages.tsx` `Related`, `AlexanderExhibition.tsx` footer |
    | Ch 05 P01 Alexander kicker | Done (chapter mark) | `ReelMark` in `Marks.tsx`, `app/story/alexander-bucephalus/page.tsx` |
    | Ch 05 P01 Alexander rail margin | Verified clear at 1366 and 1536 | `AlexanderExhibition.tsx` `RoomRail` |
    | Ch 05 P02 dual access path | Done (More painted histories + Chapters drawer ch 05) | content `related`, `site.ts` |
    | Ch 05 P03–04 / Ch 06 P02–03 covenant & bridge blocks | Done (verbatim) | `components/history-scroll/CovenantBlock.tsx`, `lib/content/history/covenants.ts` |
    | Ch 06 P01 title casing, index = plates | Done | `lib/content/history/india.ts`, `world.ts` |
    | Ch 06 P03 Act I cross-check (01–06) | Done: CHAPTERS on all 25 public film pages, 3 channels + "Registered headquarters" in every footer, 0 Mokila | local production build sweep |
    | Short routes | Done (308) | `next.config.mjs` redirects |
  - Checks: lint 0 errors, typecheck, `npm test` 379/379 (site-nav rewritten for chapters), build, e2e smoke 21/21; Playwright at 1440 and 390:
    /anatomy (every Coat and Skeleton pin, ear, closing strip), the five legend/history pages (top and covenant), Alexander's rail at 1366 and
    1536 (clear of the plates), the Chapters drawer, the footer; reduced motion; keyboard focus on pins and covenant links; redirects 308.
- [x] **29 Nov 2026 · Merge of main (PR #28) into PR #27.** Both built the 18-chapter navigation; the owner chose the directive PDF's
  structure (six per act: II · The Cadet & The Arena, III · The Citadel & Command), so `reels`/`subpages` from PR #27 stay the source and
  PR #28's `chapters`, `chapterOf`, `chapterLabel`, `chapterFor` and `nextReel(href)` are derived from them for its callers. Everything
  else from PR #28 is kept: /anatomy (anchor line, ~180° ear wording, pins, Hocks, three-lessons strip), the covenant blocks and
  "Continue the lineage" on the legends and histories, story title casing, short-route redirects. Ear rotation reads "up to ~180°"
  in the stallion pins too.
- [x] **29 Nov 2026 · Merge of main (PR #29, the founder's launch directives) into PR #27.** 23 conflicts resolved:
  - **Revenue-share figures are gated (owner's choice).** The 25%/30% slabs, the school vs BSAH obligations and the yield calculator show
    only inside the School Board & Partnership Brief (`/schools/access`, `lib/content/board-terms.ts`, server only). Chapter 17 · The
    Sovereign Ledger keeps the roll of honour and the partnership outline, and links to the brief and to "Request a board access code".
    The public `CitadelConfigurator`, `schoolShare()` and its test are removed. PR #29's leak guards (unit test + e2e bundle scan) pass.
  - **Still 18 chapters.** `/app` (The Sovereign App) is a sub-page of 11 · The Guardian; the parents door on the home page links to it
    (no new home section). For Schools menu: The Citadel, The Sovereign Ledger, the board brief, Schools & institutions.
  - **Taken from PR #29:** the seven-point plate copy (ears, neck, chest, saddle, flank, hindquarters, hoof) on home and /anatomy, the
    sharper 2911 plate film (the /legend film poster now uses it), the 17-question terminal (seven shown, "All questions"), ages 6–17,
    "Cadet Welcome Kit", payment by the 5th.
  - **Kept from PR #27:** the 8-section home, ranks Squire → Outrider → Cavalier → Sovereign Cadet and 15 pillars (PR #29's new copy said
    13 pillars and the old rank names; corrected), only contact@ / parents@ / partners@ (the new board forms used boards@; now partners@).
  - Checked: typecheck, lint (0 errors), 387 unit tests, build, e2e 23/23; screenshots in `docs/screenshots/2026-11-29-merge2/`.
- [x] **29 Nov 2026 · Owner's Act II directive: Crisis & Cure (/why), The Matrix (/science), Motion Lab (/motion-lab).**
  | Directive item | Status | Where |
  |---|---|---|
  | /why: keep opening frames, three crises, six-point "What we train for" | Kept, untouched | `components/sections/why/*` |
  | /why: larger, crisper drag handle | Done (48 px grip, solid ground, firmer gold rule, bigger arrow; also on the home CrisisCure slider) | `components/sections/shared/CompareSlider.tsx` |
  | /why: cure image framing | Done (`rightPosition="26% 28%"`: the rider whole, helmet to stirrup, at 1440 and 390) | `WhyScenes.tsx` BigSlider |
  | /why: comparison table spacing and joins | Done. Root cause: the display italic has no visible slash ("EFI/STPCI" read "EFI STPCI") and its negative tracking; slash now set in the body serif, normal tracking, baseline-aligned rows, "Tech-neck" never breaks at its hyphen | `WhyScenes.tsx` (`unbroken`) |
  | /why: anchor line above The Sovereign Truth | Done (verbatim) | `why.anchor` in `lib/content/science.ts`, `AnchorLine` |
  | /science: keep hero, four steps, ledger, evidence | Kept | — |
  | /science: smoother step transitions | Done: `transition: "fade"` on the science curtain (cross-dissolve with a short drift, no snap of a running transition); the other pages keep the curtain wipe | `components/motion/fx/CurtainChapters.tsx`, `lib/content/curtains.ts`, `PageCurtain.tsx` |
  | /science: replace the glowing golden "Lift" plate | Done with the natural photograph `tournaments-02` (bay Marwari, collected, foreleg lifted). Deliberate reuse: it also appears in the safety gallery (owner's developer approved) | `lib/content/marwari-editorial.ts` |
  | /science: classroom carryover under "Twenty minutes in the saddle" | Done (verbatim) | `comparison.carryover`, `ComparisonLedger` |
  | /motion-lab: light/dark visibility | Fixed. Viewport text used `--color-ivory`, which turns near-black in dark mode, so it became fixed off-white. The skeleton spine is off-white. Charts re-read the theme on a live switch (measured: series colours swap). Chestnut series became gold; the grid uses the line token. The PDF charts always use the light palette. "No frame" text is legible | `MotionLab.tsx`, `Panels.tsx`, `lib/motion-lab/draw.ts` |
  | /motion-lab: Coaching & Movement Awareness Lab framing, three purposes, prominent "not a diagnosis" note | Done | `app/motion-lab/page.tsx`, `lib/content/motion-lab.ts`, `layout.tsx` |
  - **For the owner (accuracy):** the lab's models (YOLOX-Nano and RTMPose-m AP-10K) track the horse only. The owner's copy said the model maps the rider's alignment and spots a slump or tense grip; the published copy keeps the owner's structure and wording but says the instructor reads the rider alongside the replay. Panel labels read "Animal observation" (not "Animal / Rider observation") and "Gait & rhythm estimate". Adding rider pose would be a separate piece of work.
  - Checks: lint 0 errors (18 warnings, the same as main), typecheck, `npm test` 387/387, build, e2e smoke 23/23; Playwright at 1440 and 390: the /why slider at 20% and 80% (keyboard), table, anchor line; /science ledger, carryover, "Every stride" grid; /motion-lab in light and dark (full page) and a live theme switch.
  - **Verification with evidence (same day, before vs after builds of main 45f48b3 and this branch):** slider grip 36×36 → 48×48 px (1440 and 390);
    anchor line and carryover line absent → present; Lift tile `science-01-original` → `tournaments-02`; Motion Lab dark-mode viewport text
    rgb(23,20,18) on rgb(23,21,19) (invisible) → rgb(250,247,240). An independent review then found, and this entry fixes:
    a returning dark-mode visitor's chart legend kept the server's light colours (palette now light on the server and during hydration, the
    theme's tokens after; measured dark swatches rgb(201,166,107) / rgb(240,235,228)); the /science dissolve could dip to the ground when
    reversed mid-step (the incoming frame now continues from its current opacity; after fast back-and-forth exactly one frame is visible);
    the grip's hover scale overrode its drag scale; "Check stride rhythm" and "joint-angle readouts" (accuracy). Tests 387/387, lint 0 errors.
- [x] **29 Nov 2026 · Owner's Chapter 14 directive: The Studbook (/fleet).**
  | Directive item | Status | Where |
  |---|---|---|
  | Keep hero, CAVALRY / VILLAGE / FIELD, "The Sovereign Marwari" study | Kept | `FleetTitle`, `FleetWorlds`, `ReferencePanels` |
  | Delete I Tassels of red, II Night and day, III Turquoise, VII On green | Done (IV–VI remain; they are also carpet-backed, as the owner did not list them) | `lib/content/marwari-editorial.ts` |
  | 12 unified studio portraits (7 Marwari + 5 Kathiawari) | **Pending: no generation credits** (Higgsfield 0.25, Lupa 0). Slots are keyed in `fleetPortraits`; until then the 6 roster horses with a fitting photo use it (Kesar, Arbudh, Zilzal, Gajraj ← grey, Shoorveer ← dark bay with blaze, Ranbanka ← chestnut gold) and the other 6 show a named plate | `lib/content/fleet.ts`, `StallionPortrait` in `FleetScenes.tsx` |
  | Purge SAMPLE lines; closing school line | Done: no "sample" in the rendered page; closing line verbatim | `Registry`, `relight.ts`, `CareLog` |
  | 7 Marwari + 5 Kathiawari under ALL / MARWARI / KATHIAWARI | Done: grouped tbodies, names, titles, breed · coat, "Registered" microchip | `Registry`, `Drawer` |
  | Eyebrow "The stallion registry · Marwari & Kathiawari lineage"; no text across faces | Done: titles on the side away from each head (desktop), at the foot over a shade on phones (`titlesClearOfFaces`, opt-in) | `StallionGallery`, `components/film/CinematicStoryReel.tsx` |
  | "Foundation lines & temperament. One standard." | Done: the 12 roster horses with one temperament phrase each from the owner's descriptions | `BloodlineIndex.tsx`, `bloodlines` |
  | Frame III "A touch on velvet." | The floating composite was the 3D model (`touch-bay-horse.glb`), now removed: the grounded photograph of a cadet's hand on the muzzle shows. A gloved-hand still is in the brief below | `lib/content/covenant.ts` |
  | App bridge above "On camera / all night." | Done (verbatim) | `stableLogBridge`, `CctvGrid` |
  | 14:00 hydration → 16:30 | Done, re-sorted after 15:30; vet round 07:00 as the owner lists it; invented incident removed | `careLog` |
  | Part 02 roster (12 names, titles, coats, descriptions) | Done (verbatim); Chetak IX, Veer, Tofan, Bahadur, Kala Bhairav retired everywhere (curtain, relight, reel, stall-cam, bloodlines, media alts) | `fleet.ts`, `curtains.ts`, `relight.ts`, `media.ts` |
  - **Owner's facts only (owner's developer, 29 Nov):** invented sample fields (microchip digits, ages, heights, hubs, stall status, pedigrees) are retired, not relabelled as real. The microchip column reads "Registered" until real ISO 11784 numbers are supplied. School hub pages no longer list stallions per hub.
  - **Image brief for when credits are topped up (13 stills, 2K, natural photographic texture, no props):** one identical seamless warm-grey studio backdrop, soft key from camera left, three-quarter head-and-shoulders portrait, each horse alert with ears forward; Marwari portraits must show the inward-curving lyre ears. 01 Kesar Marwari skewbald/ablak · 02 Arbudh Marwari light bay, four white socks · 03 Zilzal Marwari jet black · 04 Dhananjay Marwari mahogany bay · 05 Shoorveer Marwari dark bay with blaze · 06 Gajraj Marwari dapple grey · 07 Pratap Marwari golden dun · 08 Ranbanka Kathiawari chestnut gold · 09 Suryavanshi Kathiawari bright chestnut · 10 Vajra Kathiawari deep bay · 11 Abhimanyu Kathiawari dark chestnut · 12 Yuvraj Kathiawari light bay; plus frame III: a gloved hand resting on a bay horse's neck, natural light. Save as `public/images/fleet/portraits/<id>.webp` and add each to `fleetPortraits`.
  - Checks: lint 0 errors (18 warnings, as main), typecheck, `npm test` 387/387 (media manifest regenerated: the retired model), build, e2e 23/23; Playwright at 1440 and 390: hero, portraits, the four spotlight slides, registry (All, Kathiawari), drawer with Escape returning focus, bloodlines, app bridge and stall-cam, log; rendered-text checks: no "sample", closing line and bridge verbatim, all 12 names, no retired name, 16:30 present and 14:00 gone.
- [x] **30 Nov 2026 · Owner's Chapter 15 directive: The Director (/director) and The Mandate (/about).** Two copies arrived; the
  5-page one is followed (it is the superset: Mughal and Silk Road traditions, the Arabian note and the Part 03 chronicles).
  Main (PRs #31, #33) was merged into this branch first: main's curtain crossfade is kept (now also on /science), with the owner's
  12-stallion roster and main's hub changes.
  | Directive item | Status | Where |
  |---|---|---|
  | /director: replace the empty portrait frame and "Portrait to follow" with the house seal and charter plate | Done: double brass-ruled plate, gold hairlines, the BSAH seal, the four inscription lines verbatim (`director.charter`). There is no separate Vicarius Infinitum emblem in the project, so the academy's seal (`public/brand/bsah-seal.webp`) carries the plate and the house is named in its first line | `app/director/page.tsx`, `lib/content/director.ts` |
  | Founding story "The Origin · Why we built the Citadel." between the role and leadership | Done (verbatim, the two company names in bold) | `director.origin`, `app/director/page.tsx` |
  | Remove draft caveats; leadership item 02 | Done: "The academy's mandate is written as his standing letter to parents, principals, and cadets."; the letter's label is now "Standing charter • Office of the Executive Chairman" on both pages | `director.ts`, `academy.ts` (`letter.note`) |
  | Six principles grid aligned | Done: `max-w-3xl` to match the letter, even row gaps, balanced lines | `app/director/page.tsx` |
  | Keep "Ex-cavalry · command in the arena" and the corporate tree | Kept. Tree label matches the owner: "Operating arm: interscholastic leadership and cavalry sport" | `academy.ts` (`house`) |
  | /about: "Draft for the Chairman's approval" gone | Done (shared `letter.note`) | `academy.ts` |
  | Illustrated film: garbled lettering, broader heritage | Patched in place (no regeneration credits: Higgsfield 0.25, Lupa 0); see below. The broader heritage is carried by the new Chronicles section | `public/video/intro-film-v2*.mp4`, `lib/content/intro-film.ts` |
  | Part 03 chronicles (Hakim Khan Sur, Durgadas Rathore, Mughal & Deccan stables, Hari Singh Nalwa, global classical) | Done (verbatim), directly after the film: "Many traditions, one code.", a ruled list, history beside the BSAH connection | `lib/content/chronicles.ts`, `components/sections/about/Chronicles.tsx` |
  | Arabian ancestry note | Done, one sentence on the Silk Roads line, no percentages | `components/sections/about/LineageFilm.tsx` |
  | Thar gallery: replace the dull "A keeper of the breed"; remove the footnote | Done: the unused golden-hour portrait `public/media/home-horseman.webp` (elderly Marwar horseman, palm on a black Marwari, sandstone courtyard at sunrise) takes the tile; the gallery's credit line is removed (the `credit` field is now optional) | `lib/content/marwari-editorial.ts`, `components/film/EditorialGallery.tsx` |
  | No "Mokila" | None on either page (tests guard it site-wide) | |
  - **Film patch (`intro-film-v2.mp4`, `intro-film-v2-mobile.mp4`).** The source clips are not in the repo, so the shipped film was
    patched with ffmpeg. Marwar map (0.7–4.9 s): the four garbled labels ("M RAF", "Cnba Asiana", "KNEWIR" and the river label) were
    tracked frame by frame (template matching on every frame; KNEWIR tracked on its own, its patch stopping short of the rider's
    horse that slides over it) and covered with a soft, feathered blur of the map itself. A typeset "M A R W A R" (Liberation Serif)
    follows the camera where "M RAF" stood. Final world map (31.3 s on): "EDIRMIA", "Mtalp Edadk", "Aaltsa Aitu" and the
    "RAXAL / SAVAIK / Rajfual" cluster are softened, and "Hiasnaifi Ocean" became a typeset "Atlantic Ocean". Encoded as before
    (two-pass H.264 high, 4000k desktop / 1800k phones at 1280 × 720, AAC 160k, faststart; audio copied). The poster (blank
    parchment) is unchanged. The old `intro-film*.mp4` files are deleted; `scripts/build-intro-film.mjs` notes that a rebuild from
    source brings the labels back.
  - **Not covered (still generator lettering, small and brief):** the world map at 11.5–13 s ("OCEAN", "DIVIBARA"), the script on
    the campaign map at 20.5–23 s, and the faux handwriting at 23–27 s. The patches read as soft smudges on close inspection.
  - **Regeneration brief, for when credits are topped up:** one continuous parchment-and-ink journey with clean, correctly spelt
    cartography (or none): Marwar and the Thar with its forts; Rajput horsemen; Mughal imperial stables (astabal); Deccan and
    Hyderabadi cavalry; Sikh frontier horsemen; the Silk Road and sea routes bringing the Arabian horse; Jodhpur Lancers; the lone
    black Marwari on the world map. No generated lettering anywhere; labels, if any, set afterwards in type.
  - Checks: lint 0 errors (16 warnings), typecheck, `npm test` 406/406 (media manifest regenerated), build, e2e 25/25. Playwright at
    1440 and 390 (reduced motion and full motion): /director (seal plate, origin, leadership, letter label, principles), /about
    (letter, film playing `intro-film-v2` on desktop and `-v2-mobile` on phones, frame at 3 s shows MARWAR, chronicles, the five-tile
    gallery with no footnote, house tree), and /science, /safety, /fleet, /schools/zone-01a-financial-district after the merge (all
    200, no page errors). Visible keyboard focus (2 px outline). Rendered text: "Portrait to follow", "draft", "Draft for the
    Chairman", "Mokila", "generated studies" absent; the inscription, origin, item 02 line, chronicles and Arabian note present.
  - **Seen, not changed (from main):** on /schools/zone-01a at 390 px the hero's small line under "All hubs" is ivory on bright sand
    and hard to read; it predates this branch.
- [x] **29 Nov 2026 · Chapter 10 · The Shield (/safety): founder's directive, as amended by the owner.** Checklist:
  `docs/SAFETY_DIRECTIVE_CHECKLIST.md`.
  - Eyebrow `ACT II · THE CADET & THE ARENA • CHAPTER 10: THE SHIELD` (`ReelMark titled`); anchor line under the opening line.
  - Cover column: the owner's "Insurance & Safety Framework" copy; no rupee limits (₹10 L / ₹2 L paused), no "being confirmed".
  - Stable care: the five generated stills and their caption are gone; one studio plate beside an interactive five-step
    pre-ride checklist (`StableCare.tsx`). Interim plate: the helmet-and-gloves still (no image credits); swap the key later.
  - Orders of the day: the directive's eight rules, verbatim. Doctrine box copy follows them.
  - Four-plate curtain: crossfade + 1.02 drift on /safety only (opt-in props on `CurtainChapters`).
  - Kit: field-manual notes; text transitions on transform/opacity with cubic-bezier(0.22, 1, 0.36, 1).
  - Numbers: no SAMPLE tags. The unverified 14,800 hours / 0 injuries and the ₹10 L figure are withdrawn; four protocol figures
    instead (21 stallions vet-checked daily, 45-minute sessions, 6 cadets at most per batch, 1 ground spotter per mounted drill).
  - Removed the now-unused "ledger" gallery layout. Claims ledger (Blueprint Part 9) updated.
  - Checked: lint (0 errors), typecheck, 387 unit tests, build, e2e 23/23; screenshots in `docs/screenshots/2026-11-29-safety/`.
- [x] **29 Nov 2026 · The storm film on /journal (owner's clip).** A silent, black-and-white study of horses drawn in storm cloud
  (16 s), placed as an interlude between the Traditional Lore manifesto and the eight pillars (`StormFilm.tsx`, copy in
  `lore.film`, `lib/content/legend.ts`). Web copies in `public/video/storm-herd*` (H.264 yuv420p, faststart, no audio track;
  2.3 MB desktop, 0.7 MB phone, WebP posters). It plays muted and only while on screen (`TitleLoopVideo`); reduced motion and Data
  Saver show the poster. Words sit beneath the film; the caption says it is art, not footage of BSAH horses. Checked: lint,
  typecheck, 387 unit tests, build, e2e 23/23; screenshots in `docs/screenshots/2026-11-29-storm-film/`.
- [x] **29 Nov 2026 · Act II close-out: Ch 11 The Guardian (/parents), Ch 12 The Hall of Valour (/cadets), STPCI council page.**
  Checklist: `docs/ACT2_DIRECTIVE_CHECKLIST.md`.
  - **/parents:**
    - Hero anchor line.
    - Five windows rebuilt as a scroll-tied pinned scene (`GuardianWindows.tsx`, no timers). Window 04 shows the real passport
      render (`passportCover`) with the new caption.
    - Morning cards without SAMPLE (00:14–00:58, new caption). The shared curtain has hysteresis and smooth reversal.
    - Receipt line on school-partnership discounts.
    - Q08 reworded; Q09 and Q10 added.
    - Form steps re-fitted: campus, school and experience on Step 02; batch and live summary on Step 03; email-or-phone
      checked on Step 01; scroll-to-step on phones.
    - Duplicate "Enrol a cadet." banner removed.
  - **/cadets:**
    - The cards and the uniform collection follow the theme (they vanished in dark mode). Photo labels sit on dark gradients.
    - Uniform photo is the same cadet without a horse.
    - Passport follows the KGN Xerox print layout (blank identity fields, rank seals, logged hours, sign-off stamp, QR;
      no sample record).
    - Six-stage day, no clock times.
    - Skeleton overlay removed from the reels.
    - Closing line above "Confidence begins with a quiet hello.".
  - **STPCI:**
    - New `/stpci` "The Council" page under Chapter 16, with the medal turning continuously and the federation pathway.
    - The footer seal and label link to it, as do the STPCI mentions on /cadets.
  - `/passport` redirects to `/sovereign`, because the printed insert cards carry that address.
  - **Flagged for the owner:** the print job sheet's rank names and 13-row matrix differ from the site; its figures need
    confirming before print; the /cadets title card still shows the hooked-ear photo.
  - **Checked:**
    - lint (0 errors), typecheck, 399 unit tests, build, e2e 25/25.
    - WCAG contrast audit (light and dark): 0 failures.
    - Screenshots in `docs/screenshots/2026-11-29-act2/`.
- [x] **29 Nov 2026 · PR #31 review before merge (independent code review + directive coverage audit).**
  - **Fixed:**
    - The shared curtain (`CurtainChapters`) replayed a reversed transition backwards when interrupted. It now settles a
      reversed timeline at its start and a forward one at its end before retiring it.
    - The kit name on /safety is read once per change: a stable live region sits outside the keyed motion block.
    - The five windows on /parents never show two captions at once, and the picture is never thinned mid-change. Phones
      under 700 px tall hide the label, clamp the caption and keep the picture at least 28svh.
    - The passport QR opens /verify and prints no sample cadet code. The passport print copy moved to
      `lib/content/academy.ts` (`passportPrint`).
    - The morning-card times are described correctly as minutes from arrival at the stable.
    - The /journal manifesto text is readable in dark mode (parchment ink).
    - "ENTRIES OPEN" on /tournaments used a hard-coded light hex (1.10:1 on the light page). It now uses the gold role token.
  - **The contrast audit had a blind spot, now closed.** It read only `rgb()` colours, but Tailwind 4 writes translucent fills as
    `oklab()`, so those backgrounds were skipped. The audit now resolves every CSS colour through the browser and composites
    translucent fills onto the ground beneath them. That surfaced 41 older failures on 10 pages, all fixed with role tokens
    (`tests/contrast-tokens.test.mjs` pins them):
    - /tournaments fixture board:
      - It sat on `bg-black/40`, a leftover from the retired dark scenes that turned the light board grey (gold status 2.3:1).
        It now uses the house `.plate`.
      - The header and the rows share one grid, so the column labels sit over their columns, and the status column fits
        "ENTRIES OPEN →".
    - Covenant panel on /history/india, /history/world, /story/pratap-chetak and /story/rani-lakshmibai:
      - It mixed in `--color-ember`, which turns to dark leather in the dark theme (body text 2.6:1). It now has its own fixed
        `--hs-panel`.
      - The kicker is a deeper gold (3.4:1 before, now AA).
    - /stride and /anatomy movement-lab notes: `text-caramel`, the dark-theme brass, 2.85:1 on ivory, is now `text-brass`.
    - The story-reel top-bar sub-label (/curriculum, /fleet, /tournaments): `text-sand/60` is now `text-dust`.
  - **Coverage:** every line of the Shield directive, the Act II directive and the KGN Xerox job sheet is done or adjusted on the
    owner's instruction. Owner items still open:
    - documentary photography for the four safety frames;
    - the clean-ear uniform photo and the /cadets title card;
    - the saddle-room still;
    - the job sheet's rank names and figures before print.
  - **Link map** (`docs/LINK_MAP.md`): 64 pages crawled (after merging main: PR #33 folded the old 01C page into 01B), 0 broken links, 0 missing anchors, every chapter and sub-page in the
    sitemap.
  - **Checked on the final build:**
    - lint (0 errors), typecheck, 406 unit tests (with main merged), build, e2e 25/25;
    - WCAG contrast audit on all 47 sitemap pages, light and dark: 0 failures.
    - Text over photographs relies on its gradient and is checked by eye in the screenshots.
- [x] **Session 29 Nov 2026 · Chapter 13 · The Citadel (founder's master directive + the owner's two adjustments).**
  - **Map (part 01):** the satellite map's pan limits no longer force a zoom that cut off north India on wide screens (maxBounds
    widened, minZoom 2); "All India" frames Dehradun/Jodhpur to Kerala; the tilt is levelled whenever the camera reaches the national
    view; the zoom buttons moved top-right under the toolbar (the place card covered them). Ten separate circuits with the directive's
    25 corridors verbatim (`network` in schools.ts), a pin per circuit city plus 01C at Vijayawada and Marwar; no school names anywhere.
    Zone 01 is corridors only (owner's answer): 01A and 01B in Hyderabad, the old 01C Gachibowli page folded into 01B (redirect), fleet,
    records and the sample cadet moved with it. Hub rows, popups and pages show "Planned corridor · 6-stall base", never a tier.
  - **Scroll glitch:** "10 circuits mapped" is a handled scroll (Lenis re-measured first, its own anchor handler kept out); the Zones
    map placeholder reserves the map's full height. Lands exactly under the bar at 1440 and 390, no backward jumps.
  - **Partnership (part 02):** "THE PARTNERSHIP MODEL · Your campus builds the arena. BSAH commands the standard." with the three lines
    verbatim (also on /sovereign-ledger, which renders the same section); revenue terms stay gated; access hint names the gift box.
  - **Part 03:** Five Doors gallery deleted (images kept); the three pavilion tabs and 1.5–3 acre copy off the page; new
    `SixStallCitadel` section (Option A 60×60 square, Option B 60 ft round pen, drawn to one scale; the stable schedule; the owner's
    estimate line **~₹8.5–11.5 Lakhs**, never ₹15.50–20.70 L). **Sovereign Council archived, not deleted:** `council.visible = false`.
    Gated brief and MOU now on the 6-stall base (clause 1, `{capex}` ~₹8.5–11.5 Lakhs, tier select removed). `/schools/network`
    redirects to `/schools#network`. "groom quarters" is public copy now, so it left the board-term leak lists.
  - Checked: typecheck, lint (0 errors), 388 unit tests, build, e2e 23/23 (board-term scan clean); map framing at 1366/1440/1920/390,
    zoom-out, overlap and scroll measured in Playwright (map imagery stubbed: no MapTiler key in this container); screenshots in
    `docs/screenshots/2026-11-29-ch13/`.
- [x] **Session 30 Nov 2026 · Act III close-out: Chapter 16 The Circuit, 17 The Sovereign Ledger, 18 The Gate & Command** (founder's two
  directives, 30 Nov 2026).
  - **/tournaments:** the medal enters on opacity only (the 0.92→1 scale caused the load pop) on its own layer, and the GLB is preloaded with
    the HTML (`preload()` in the page). Eyebrow names STPCI. New `CouncilCharter` under the title card (charter verbatim, `council.charter`;
    links to /stpci, which stays, owner's answer). Sample standings → `QualifyingDisciplines` (three disciplines verbatim). Fixture board:
    the letter-scramble `Flip` is gone; Window · Fixture · Circuit zone · Status, every fixture "Inaugural season · Announcing soon", no dates.
    Fixture slugs lost their years (`governors-cup`, `hyderabad-interschool`, `junior-lancers`; the old addresses 308 to them); fixture pages
    show the window, zone and an indicative order of the day. Hall of champions → `Laurels` (The Governor's Laurels, three honours
    verbatim, no winners). Hub cards and the map's hub cards read "Target Academic Corridor · Partner School Hubs Forming" (`hubPublicLine`; the
    "Planned corridor" eyebrow and "Proposed · not contracted" status are gone; tests/satellite-map.test.mjs now requires the public line
    and that each card's body still says the corridor is proposed). Peg run, showcases and doctrine unchanged.
  - **Reel overlap (shared `CinematicStoryReel`, also /curriculum and /fleet):** title zoom capped at 1.35× (was 4.2×), slide frames
    clip, the outgoing title is gone (3.6 s) before the handoff (3.85 s) and the next title fades in after it. Measured: one visible title
    at every 100 ms sample across all three handoffs.
  - **Scroll:** `/tournaments` (and its fixture pages) scroll natively: Lenis is not mounted there (`lib/motion/native-scroll.ts`). Nothing on
    the page pins; PegRun keeps its tabs, arrow keys and Play the run.
  - **/sovereign-ledger:** new hero and subcopy verbatim (no tuition-share wording), the four pillars as a ruled register
    (`LedgerPillars`, `lib/content/ledger.ts`), hall of champions removed; ModelFlow and the board-brief strip kept.
  - **/contact:** corridor copy moved to `lib/content/gates.ts` with the directive's lines (fees from `pricing.ts`: ₹12,500 + GST =
    ₹14,750, kit ₹5,000 + GST = ₹5,900, first month ₹20,650). The desk's "Demo…" note and DEMO MODE boot lines are gone (shared Terminal,
    so also / and /command); the no-answer fallback no longer says "demo". HQ: "Hyderabad, Telangana, India." with the location note;
    "Monday – Saturday, 09:00 – 18:00 IST" without "(sample)". The form's link reads "Privacy notice"; /privacy keeps its draft banner
    until counsel supplies the retention period and grievance officer (owner's answer).
  - Checked: typecheck, lint (0 errors), 418 unit tests (new tests/act3-close.test.mjs), build; screenshots of /tournaments,
    /tournaments/governors-cup, /sovereign-ledger and /contact at 1440 and 390; reel, medal and reduced motion measured in Playwright.
    The map's satellite imagery cannot be checked here (no MapTiler key in this container).
  - **Review pass (same day):** an independent review of the diff found the map's hub cards still showing the sales wording and the
    desk's "How do schools compete?" answer still citing standings and a "sample" fixture; both fixed. The Laurels label no longer repeats
    "inaugural honours"; the HQ coordinates drop the repeated City cell. Verified: 126/126 rendered-page checks on a fresh production build
    (every directive line, removals, fixture redirects, one model download, one visible reel title per frame on /tournaments, /curriculum
    and /fleet, reduced motion, focus rings, nav clearance), 418 unit tests, typecheck, lint 0 errors, build.
- [x] **30 Nov 2026 · Chapter 14 · The Studbook (/fleet): founder's master directive.** *(Superseded: PR #32's implementation is the one on main; PR #35 took main's version when it merged main, and keeps only its tests, adapted to main, and the portrait batch.)*
  Checklist: `docs/FLEET_CH14_CHECKLIST.md`.
  - **Roster:** the directive's twelve, verbatim (7 Marwari, 5 Kathiawari). Chetak IX, Veer, Tofan, Bahadur and Kala Bhairav are
    retired.
  - **Microchips:** no invented numbers; every stallion reads "Microchipped · ISO 11784" (owner's decision).
  - **Registry:**
    - grouped by breed under the All / Marwari / Kathiawari tabs, with the closing line under the table;
    - the drawer shows the description, with no sample pedigree;
    - every SAMPLE line is gone from /fleet.
  - **Renames:**
    - the spotlight eyebrow reads "The Stallion Registry · Marwari & Kathiawari Lineage";
    - the spotlight titles are kept off the horses' faces (`titleSafe` on `CinematicStoryReel`);
    - the bloodlines heading reads "Foundation lines & temperament. One standard."
  - **Copy:**
    - the app bridge sits above the stall-cams;
    - the stable log moves hydration to 16:30 and the vet round to 07:00.
  - **Frames and gallery:**
    - frame III shows its grounded still; the 3D composite is gone;
    - gallery cards I, II, III and VII are removed.
  - **Portraits: waiting on image credits** (Higgsfield 0.25, Lupa 0).
    - `docs/reference/generation/PORTRAITS.md` and `portrait-batch.json` hold the owner's prompts per horse, one fixed backdrop,
      licensed Commons references and the install steps.
    - Until then, six stallions use matching studbook stills and six show a coat swatch.
  - **Checked:**
    - lint (0 errors), typecheck, 417 unit tests, build, e2e;
    - WCAG audit on /fleet and the hubs: 0 failures;
    - link map: 0 broken links;
    - screenshots in `docs/screenshots/2026-11-29-ch14/`.
- [x] **Session 30 Nov 2026 · Chapter 13 re-review and re-verification (with evidence).**
  - **Gaps found and fixed:**
    - The school application refused the 6-stall base (minimum 0.5 acre; the number field accepted only whole numbers). It is now
      0.15 acre and `step="any"`, with a test that 0.2 passes and 0.1 fails.
    - Database reference data was still six zones with 01C = Gachibowli. New migration `20261129001000_ten_circuits.sql`: ten
      circuits upserted by code (ids kept), 01B renamed, 01C = the Vijayawada–Amaravati corridor. Applying it to the live project is
      the owner's step.
    - Public revenue pitches the PDF keeps behind the code: the Chapter 17 blurb (Chapters drawer and footer on every page) said
      "the 25% / 30% model"; /sovereign-ledger said "the school shares in the tuition"; the network intro said "revenue-sharing
      partnerships". All reworded. The guards are widened (site.ts and /sovereign-ledger in the strict list, a share-pattern scan
      across app/components/lib, and "25% / 30%" in the e2e scan), and each is proven to catch the old blurb.
    - Curly apostrophes as in the PDF.
  - **Evidence** (`docs/screenshots/2026-11-29-ch13-verify/`, `evidence-report.json`):
    - All 51 owner-copy phrases, including the 25 corridors pulled from the PDF itself, appear in the PDF and on /schools.
    - Removals scan: 0 hits on 6 pages.
    - All 10 /schools images are modern campus scenes (contact sheet).
    - Zone selects on /contact and /parents: 10 zones, 25 corridors.
    - Board code: wrong code refused; right code opens the brief with no errors; Lock closes it.
    - Map at 1366/1440/1920/390: every pin framed, no overlaps; the scroll lands exactly.
  - Checked: typecheck, lint (0 errors), 407 unit tests, Supabase suite 219/219 (the migration is re-runnable, zone ids
    unchanged), build, e2e 25/25.
  - **Not verifiable from the container:** blackstallion.academy returned 502 through the proxy even once allowed (no public
    DNS, or unreachable), and the Vercel team that deploys it is outside this session's Vercel connection.
- [x] **Session 30 Nov 2026 · Chapter 13, third review (independent reviewer) and fixes.**
  - **Correction to the entry above:** "applying it to the live project is the owner's step" was wrong. The live project runs the
    operations schema (`school_hubs.school_name / slug`, no zones table; `supabase/live/`), and `supabase/live/README.md` forbids
    applying the website-only tree there. `20261129001000_ten_circuits.sql` is design-tree only; it now says so in its header, and a
    guard stops it (naming the table) if any row still points at a zone or hub it would relabel. Proven: a cadet in old zone 05
    makes it abort with nothing changed. No live migration is needed; the ten circuits live in site content.
  - **Fixed (found by a fresh reviewer, each checked in code first):**
    - The tuition-share pitch was still public on /contact and in the Command Terminal (/command and home). It is reworded to the
      Partnership Model, and guarded in unit and e2e tests; the guards are proven to catch the old lines.
    - The /contact school form offered only the retired tier sizes; it now offers the 6-stall base (~0.18–0.21 acre, 60–100 cadets).
    - Hub pages read as working campuses. They are now "Planned corridor · not a campus", with sample figures flagged, "Register
      your interest" instead of "Book a hub visit", and the same framing on the map pins.
    - A production note was showing as copy in the showcase intro. Pavilions are marked bespoke, as the owner's estimate note says.
    - The estimate is now written one way everywhere: "~₹8.5 Lakhs – ₹11.5 Lakhs".
    - Map: "All India" frames the whole country (Ladakh to Kerala); the panel has its Hyderabad button back; the phone label
      layout is measured with 0 collisions at 390/1366/1440/1920.
    - The archived Council cards are typographic, with no placeholder portraits, so reactivating them meets PDF part 03 #3.
    - The gated plan draws the base's floodlights; a duplicate image caption is removed; the hub tiers are set to standard.
  - Checked:
    - typecheck, lint (0 errors), 414 unit tests (new `tests/chapter13.test.mjs`), build, e2e 26/26 (new redirect and hub check).
    - Supabase design tree 219/219 plus the guard demo; live replica 460/460, untouched.
    - WCAG AA contrast: 0 failures on 5 pages, light and dark (878 text nodes).
    - Keyboard: 70 stops, all with a focus ring. 35 internal links and anchors resolve. Nothing in the 80 px nav band at 1440/390.
    - Copy vs PDF 51/51; removals 0 on 8 pages.
    - Evidence in `docs/screenshots/2026-11-30-ch13-review3/`.

- [x] **30 Nov 2026 · PR #35 merged with main (PRs #32 and #34).** Main's Chapter 14 (PR #32) is kept; PR #35's duplicate
  Chapter 14 is dropped.
  - `tests/fleet-ch14.test.mjs` now checks main's version against the directive.
  - Fixed in main's version: the registry's group headers use `scope="rowgroup"`.
  - Fixed in main's /about film text: "as Marwar's horsemen tell it" on the Arabian line, matching the owner's
    framing-as-tradition decision.
  - Kept from PR #35: the Desert Ancestry, the passport system and the review fixes.
- [x] **Session 30 Nov 2026 · Owner's two directives: Navigation & Cross-Chapter Audit, and What the Saddle Does (benefits).**
  - **Cadets mega-menu:** "The Circuit" and "The Council · STPCI" were two different pages (/tournaments and its sub-page /stpci),
    not one duplicated link. The column now lists Motion Lab · The Circuit · Horse Shoes & Equipment; no page was retitled, and
    /stpci stays in the Chapters drawer, the footer and on /tournaments. No "Mokila" anywhere in app, components or lib.
  - **/science:** order is now four frames → "Twenty minutes in the saddle" → "Every stride" → the two featured quotes (new
    `SaddleQuotes`) → "What we can stand behind" with the four-group benefits list (new `BenefitsList`). Comparison table gains
    Breathing, Symmetry, Focus and Nervous system; its "not measured outcomes" note became a positive line. The "not published yet"
    disclaimers are gone: [1]–[3] keep their sources, [4] and [5] are restated positively, [6] (the cortisol/muscle-count note) is
    removed. **Claims kept inside the Blueprint Part 9 ledger (user's decision):** posture is "trained", never "corrected"; therapy
    has no clinical promise; the heart-field point says people *feel* calm beside a horse (no electromagnetic-field physiology);
    the DNA point became the shared history of humans and horses; Nervous system reads "steadies and settles", not "down-regulates
    anxiety". All other owner wording is verbatim.
  - **/why:** the three manifesto lines ("reclaims" was already correct in source) now use the home page's numbered cadence (01 ·
    02 · 03 in mono, gold hairlines). Crisis/Cure table gains Temperament, Accountability, Resilience, Environment (verbatim). New
    `HealthBenefits` section "Physical & mental / health for growing cadets." right below "What we train for" (point 01 says "trains
    an upright posture against screen-time slouching" instead of "corrects").
  - **Command guide everywhere:** the cowboy-and-horse cursor-scrub film from /command now heads the homepage Command section (it
    replaces the faint pasture still) and the /contact desk (`CommandExperience guide`). /command itself keeps him in its hero.
  - **/privacy:** draft banner removed; retention and grievance desk lines per the directive; storage region corrected to
    Northeast Asia (Seoul) (launch gate G9); notice version `2026-11` in both the page and `PRIVACY_NOTICE_VERSION`.
  - **/gallery:** the empty state reads the owner's "visual chronicle" line. **/verify, /stride, /motion-lab:** unchanged.
  - **Images (owner's team to generate in Gemini):** prompts, target paths and aspects in `docs/IMAGE_PROMPTS_2026-11-30.md`
    (five cadet-with-horse frames for "Every stride", a four-piece studio tack set for the /equipment carousel and palette tiles,
    the instructor tack-fit still with the owner's exact prompt). Current images stay until the files land. Ivory tile alt text
    fixed to match its picture.
  - **Not done:** `all_website_data.json` was not regenerated (no TypeScript runner in this container).
  - Checked: typecheck, lint (0 errors in touched files), 406 unit tests, build; Playwright at 1440 and 390 for /science, /why,
    /privacy, /gallery, /contact, home §7 and the Cadets menu (1366, 1440); reduced motion on /why and /contact.
  - **Review pass (same day):** the guide's film (about 5.6 MB) was fetched as soon as the page mounted, so every home-page
    visit downloaded it even without reaching section 7. `CursorScrubVideo` now waits until its stage is within a screen of the
    viewport (IntersectionObserver); measured: 0 film requests at the top of the home page, 1 once section 7 is near, and
    /command's hero still loads it at once. The /contact guide panel is 16:9 (the 21:9 frame showed side bands). The /science
    label "The honest part" is kept, per the navigation directive's "keep intact". Re-checked: 406 unit tests, typecheck, build,
    e2e 25/25 (51 routes, no page errors or CSP violations), all five mega-menus open and close with CLOSE ×, all 42 menu links
    answer 200, no "Mokila".

- [x] **Session 1 Dec 2026 · Raj's phone review (16 photos): 13 numbered changes.** Screenshots for every number, phone (390) and
  desktop (1440), are in `docs/screenshots/2026-12-01/NN-*.png`.
  1. **Specimen plate buttons** (home §3 and /anatomy): Play/Pause and Full screen moved out of the photo onto the caption row,
     small (36 px); only "Whole horse" stays on the film; in full screen all controls come back inside. `StudioFilm.tsx`,
     `SpecimenPlate.tsx`.
  2. **/anatomy stride readout no longer shakes the page**: the hooves are four fixed slots (LH LF RH RF) that light up instead
     of a sentence that changed length 6× a second and re-wrapped. Measured on a phone over 5 s of playback: readout height
     constant (46.2 px), scroll position constant. `MovementLab.tsx`.
  3. **Mobile top-bar glitch**: root cause was #2 (each re-wrap nudged the scroll, which flipped the header). The header now
     also needs a run of scrolling (24 px down to hide, 12 px up to show). Measured: header stayed put during playback.
     `SiteNav.tsx`.
  4. **Clinical/review labels removed** from the /anatomy body-systems panel: no "Supported evidence", "Flagged for clinical
     review", "Scientific review note", "Scientific accuracy audit" or "Verified citation"; Heart badge reads "Systematic
     review"; the Heart line no longer claims "without exaggerated cardiovascular strain". `public/anatomy/matrix.html` (and the
     unused `Matrix.tsx`).
  5. **"AI placeholder" and sample labels removed sitewide**: /cadets photo caption gone, spotlights note reworded; /curriculum
     footnote now "Each campus confirms its own timetable before launch. Batches of 4 to 6 cadets per arena session." (fixes the
     old "eight cadets" contradiction); "(sample)" gone from hub pages; "Illustrative" gone from /curriculum and /schools; the
     /command fleet answer no longer says "sample figures". Kept (by decision): the /verify demo record and /app demo screens.
     **Standing rule** added to `CLAUDE.md` and the film-direction skill; `tests/public-labels.test.mjs` fails if such labels
     come back.
  6. **Weekend Circuit** (Sat & Sun) is now 06:30–09:30 AM · 04:00–06:30 PM on /curriculum, the hub 01A page and the /command
     timings answer.
  7. **/safety "The numbers we publish"**: "6 · cadets at most per arena batch" → "100% · safety & tack check before every
     mount"; the other three tiles unchanged.
  8. **The broken "f" in "Master yourself first."** (/about): each word's reveal mask clipped the italic f's overhang; the mask
     now has side room (padding cancelled by negative margin). Fixes every use of `MaskedLineKineticStage`.
  9. **The Marwari film moved off the home page to /legend, untrimmed**: the 63.3 s originals from 15 Nov (commit 0678965) with
     the "BLACK STALLION" end card restored are `public/video/marwari-film-full*.mp4` (the trimmed files are removed); the film
     loops on /legend under the title section. The home page now has no film. Footage/music licence is still unverified
     (`public/audio/LICENSES.md`).
  10. **Animated rank pins**: `components/motion/RankPin.tsx`, a round "SOVEREIGN CADET · BSAH" pin with a rearing horse and a
      ribbon naming the rank, in bronze (Squire), silver (Outrider), gold (Cavalier) and brass (Sovereign Cadet). Stamps in on
      scroll, then a slow band of light; static under reduced motion. On the home rank cards and the /curriculum rank panel.
  11. **Gold travelling light on all main buttons**: CSS-only `.brass-trace` (app/globals.css) on every `Cta` (solid and
      ghost), form submit buttons, the nav "Enrol a cadet", the /legend pills and the finale buttons; faster on hover/focus.
      The finale's first button keeps its canvas `BrassBorder`.
      **3 Dec 2026 (owner): superseded.** main's canvas `BrassBorder` (2 Dec) now carries the gold light; the CSS `.brass-trace`
      is removed, and the "main buttons only" narrowing comes with PR #48 (`glow` prop). The /vote submit uses `BrassBorder`.
  12. **Closing section on phones**: the motto and "Begin at chapter one" sit on the ground below the horse instead of behind
      it; the three buttons are a little tighter. Desktop unchanged.
  13. **Student vote page `/vote`** (Meta campaign): anonymous (vote, school, city, optional class; no name, e-mail or phone),
      UTM tags kept, honeypot + rate limit (40 per 10 min per connection since 3 Dec: a class shares one network) + Turnstile when configured. Stored by `submit_school_vote`
      (`supabase/migrations/20261201002100_school_votes.sql`, live copy uses `is_website_staff()`), falling back to the lead
      webhook/Formspree. Staff tally by school and city on /admin/schools; never shown publicly. Privacy notice gains a
      "School votes" section (version 2026-12). **The migration still has to be applied in Supabase.**
  - Checked: typecheck, lint (0 errors), 474 unit tests (new: public labels, vote action), 235 database tests (16 new for the
    vote), build, e2e 28/28 (film check moved to /legend; new anonymous-vote delivery check), 0 page errors in the screenshot
    run. `scripts/test-engineering-browser.mjs` still references the old home films (stale before this session).

- [x] **Session 4 Dec 2026 · Phone speed and bug pass, Android and iOS (change 24).** Full report with the before/after table:
  `docs/MOBILE_AUDIT_2026-12-04.md`. Measured as a first visit on a Pixel 7 profile at 1.6 Mbit/s with a 4× slower CPU
  (`scripts/measure-mobile.mjs`) and laid out at six sizes from 320 to 768 px on 40 pages (`scripts/mobile-matrix.mjs`).
  - **Speed:** loader pictures 549 → 147 KB on phones; 109 stills get a 960 px phone copy (18% of the bytes); /cadets and /vote
    heroes load first; GSAP parallax loads after hydration; the footer no longer prefetches every chapter. Main picture time:
    /cadets 10.2 → 5.2 s, /curriculum 7.2 → 2.9 s, /contact 5.2 → 2.3 s, /parents 4.8 → 2.5 s, /schools 8.9 → 4.5 s,
    /vote 4.6 → 3.3 s; passport page script 988 → 365 KB.
  - **Touch:** footer links 18 → about 44 px on touch screens; larger hit areas on label links, /anatomy points, /statue dots.
  - **Layout:** no sideways scroll, broken pictures, page errors or zooming fields at any of the six sizes.
  - **Guard:** `tests/mobile-budget.test.mjs`. **Not done** (listed in the report): the loader still covers the page until script
    arrives (needs the owner's decision), a lighter phone cut of the opening film, fonts, /schools 3D on tap, a lite mode.
  - Lab numbers only (no GPU, Chromium only): real iPhone and Android checks are listed at the end of the report.

- [x] **Session 3 Dec 2026 · Raj's review of the passport, quotes and horse (6 screenshots): changes 20–23.** Screenshots in
  `docs/screenshots/2026-12-03/`; Gemini prompts in `docs/IMAGE_PROMPTS_2026-12-03.md`.
  20. **Rank pins removed ("they look like toys").** `RankPin.tsx` and its CSS are deleted (this withdraws change 10); the rank
      cards on the home page and /curriculum show level, name and text only. Four professional rank medals are made in Gemini from
      the owner's real pin photo (jobs `rank-medal-*`, targets `public/images/ranks/medal-*.webp`); the slots are wired
      (`lib/content/rank-medals.ts`, `RankMedal.tsx`) and switch on with `ready: true` when the files land. **Waiting on the images.**
  21. **Welcome Kit shows the owner's blue passport** (`public/media/passport-blue.webp` + AVIF, key `passportBlue`), contained,
      never cropped, on a cell of the picture's own ivory.
  22. **Quotations: still photo + quote, no pixel effect.** `DitherBackdrop.tsx`, `lib/motion/dither.ts` and `tests/dither.test.mjs`
      are deleted; the seven quotation sections (/why twice, /curriculum, /tournaments, /fleet, /cadets, /parents) show the same
      pictures as plain photographs under their scrim. Slot table `dither` is now `quotePictures` (`quotePictureFor`).
  23. **/why "Nothing to scroll" horse:** it comes from `HorsePlate.tsx` (media key `kalaPortrait`, shared with /journal's lore plate
      for Kaal). /why now has its own slot, `whyPlate.horse` (job `why-horse-plate`, `public/images/why/horse-plate.webp`),
      `ready: false` until the Gemini picture is delivered; /journal is untouched. **Waiting on the image.**

- [x] **Session 2 Dec 2026 · Raj's five screenshots: changes 14–18** (numbering continues from 1 Dec). Screenshots, phone (390)
  and desktop (1440), in `docs/screenshots/2026-12-02/NN-*.png`. Merged `origin/main` (PR #42) first.
  14. **Storm film (/journal): clean edges and its own score.** The ivory fade at the bottom and the dark frame fill are gone; the
      film has hard edges. New original 16.5 s cue (`scripts/build-storm-score.py`): tanpura-style drone, nagara-style drum
      building to the big flash, thunder on each of the four lightning flashes (4.8, 7.4, 11.7, 14.9 s), the distant herd, one
      neigh, one snort; folded so the loop has no seam; muxed into both cuts (picture copied). Sound follows the site's Sound
      switch (music ducks under it) and a Sound on/off button below the picture. Reduced motion / Data Saver: poster only.
      `StormFilmPlayer.tsx`, `StormFilm.tsx`, credits in `public/audio/LICENSES.md`.
  15. **Horse tear reveal (/why "Nothing to scroll")** replaces the Plate I photo: a sheet reading THE FEED SAYS / SCROLL tears
      in two as you scroll, and a black Marwari (lyre ears touching, forelock, white star) rises into the gap, opens its eyes,
      follows the pointer, blinks, narrows its eyes on a click. Adapted from the owner's tiger component; all SVG.
      `components/motion/HorseTearReveal.tsx`, `HorsePlate.tsx`. Reduced motion: torn and looking, not pinned.
  16. **Tumbling quote deck** on /why (replaces "The sovereign truth") and /curriculum (replaces "The warrior trait" pixel band):
      the six doctrine lines as parchment cards that tip forward and land as the page scrolls (finite, page-scroll driven, no
      wheel capture); words fade as a card tips so nothing reads upside down; Prev/Next buttons and arrow keys; a live region
      names the card. Adapted from the owner's tumble-deck component. `components/motion/QuoteDeck.tsx`; the six lines live in
      `lib/content/doctrine.ts` (the four remaining single-line pages read theirs from there). Blueprint archetypes S73, S74.
  17. **Gemini prompts** for the Hair Whorls lore plate (a new file, so the grey horse elsewhere is unchanged) and the
      "04 Formation" picture (BSAH cadets instead of khaki police riders): `docs/IMAGE_PROMPTS_2026-12-02.md`, jobs
      `lore-hair-whorls` and `curriculum-formation` in `scripts/gemini-jobs.json`. **Waiting on the images**; swapped in when
      they land.
  18. Records: this entry, Blueprint Part 4 rows, screenshots.
  - **15 and 16 withdrawn the same day (owner, 2 Dec 2026):** the horse tear reveal and the quote deck are removed; /why's
    Plate I photograph and the "sovereign truth" / "warrior trait" quote sections are back exactly as on main.
  19. **Horse-roads chart (/horses-of-india-and-the-world) toward a painted relief map** (owner's reference: an Alexander-route
      map with teal sea and painted mountains). Two dhows now sail, one on each sea road (Aden → Gujarat, Muscat → Sindh),
      leaning with the road and bobbing gently; moored at port under reduced motion. The Aden sea road no longer cuts across
      Arabia's coast. Fixed: under reduced motion the two sea roads were invisible (server-drawn at length 0, never reset).
      The relief base is a Gemini job, `chapters-horse-roads-relief`, painted over `docs/reference/maps/horse-roads-guide.png`
      (the chart's exact coastline, `scripts/render-map-guide.mjs`); prompt in `docs/IMAGE_PROMPTS_2026-12-02.md` §3. The
      chart switches to it with `mapRelief.ready` in `lib/content/backdrops.ts` (tested with a stand-in: painted base, no paper
      or rhumb lines, names with an ivory halo, port dots ringed). **Waiting on the painting**, then an alignment pass.
      Screenshots `19-horse-roads-*.png`.
  - Checked: typecheck, lint (0 errors), 498 unit tests, build, e2e 28/28, 0 page errors in the screenshot run; storm film
    plays and the Sound button toggles it at both sizes; deck Previous moves 06 → 05; reduced motion shows no video or pinning.

- [x] **Session 1 Dec 2026 · Visual pass from the owner's phone-and-laptop review** (owner's decisions this session: the film takes
  the opening film's music; image disclaimers go but real archive credits stay; the Arabian horse from a free-licence photo, else Gemini).
  - **Marwar Journey film (/legend, /worlds):** v5 cuts at 21.8 s, just after the Black Stallion gate (the run into the palace grounds is
    gone), 0.6 s fade to black; scored with "Desert Rajasthan Folk Music" (0:24–0:46) plus the gallop bed and a neigh at the gate, at the
    opening film's −16 LUFS. Caption "The Marwar Journey · The Gate · Black Stallion." (no running time). v4 files removed; credits in
    public/audio/LICENSES.md, the footer and /worlds.
  - **Disclaimers removed:** "Artistic reconstruction", "An imagined …", "Artistic interpretation", "Illustration", "AI-generated",
    "AI placeholder", "generated imagery", "Scientific motion study", "NOT A SCIENTIFIC CLAIM", "none of them is a historical record".
    Kept: archive photographs' and period paintings' credits on /history/marwar, data/money/legal caveats, "Sample cadet". The painted
    officer on /history/marwar is captioned "A Rajput officer of the period" (never named as Sir Pratap Singh).
  - **Stamps & logo:** /curriculum "Graded three ways" uses the academy's crest stamp (AcademyStamp), pressed one after another; /about
    shows the flat logo at full size and bsah-emblem.glb is deleted (−1.3 MB).
  - **Dither ("Ink Garden" pulse / "Portrait art" shimmer):** lib/motion/dither.ts + components/motion/fx/DitherBackdrop.tsx (Canvas2D,
    one pixel per 9 px cell scaled by CSS, 24 fps cap, paused offscreen and in hidden tabs, still under reduced motion, nothing fetched on
    Data Saver). Behind all six ReplayHeadline quotes and the /why anchor line (interim stills that their own page does not show; /parents and
    /tournaments were moved off their pages' hero and slideshow pictures after the runtime review;
    measured contrast: headlines ≥ 10:1, labels ≥ 5.5:1), and a shimmering Arabian panel in the Desert Ancestry (interim `rearing`:
    Wikimedia and Openverse refused downloads from this network, so the Arabian comes from the Gemini pack). Measured: ~20 fps on screen,
    0 frames offscreen, 0 under reduced motion, no long tasks.
  - **Painted backdrops:** components/film/PaintedBackdrop.tsx + lib/content/backdrops.ts, wired into 17 story sections (home "Why we
    exist", /about creed, /safety doctrine, /legend 1193 and 1576 beats and "Eight hundred years", /why crucible and train list,
    /tournaments council, /fleet welfare, /cadets pathway, /director origin, /stpci pathway, /app pillars, /journal vow, the Pratap and
    Lakshmibai afterwords). Each stays exactly as it was until its painting is delivered (`ready`), then sits on the painting over a
    token scrim (globals.css `.painted-scrim-*`).
  - **Chapter 06 · the horse roads into India:** components/sections/chapters/TradeRouteMap.tsx, an antique chart drawn in code (same
    projection as the Desert Ancestry chart), the sea road then the dotted mountain road drawing with scroll (r()), a dhow sailing the sea
    road, names in the site's serif; an aged-paper texture from the pack lays over it once delivered (no geography in the texture).
  - **The Pushkar Fair** (/history/pushkar, a Chapter 06 sub-page; Archive menu, sitemap, linked from the India scroll's tenth scene):
    a Rajasthani miniature page, copy from the scroll's own sourced scene plus well-established facts, the scroll's Pushkar painting as
    the interim title plate; four parts whose plates appear as delivered.
  - **Gemini pack:** docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md + 38 jobs in scripts/gemini-jobs.json (17 painted
    backdrops, 8 dither subjects incl. the Arabian, 6 curriculum cadets with their horses, 5 Pushkar miniatures, the /journal plate I
    that repeated /why's, the chart paper); new `painted` and `dither` house styles in scripts/gemini-image.mjs.
  - Checked: typecheck, lint (0 errors), 488 unit tests (new dither, backdrops and visual-pass-1201 tests), build; screenshots at 1440
    and 390 of every touched section; nav clearance on the new pages.

- [x] **Session 1 Dec 2026 · Verify and review of the visual pass** (`/verify and review`; commits 1065ef1, a873187 and this one).
  - **Painted backdrops, AA before any painting lands:** five slots were switched on with a stand-in painting and measured (text made
    transparent, p95 background under each box, coloured child spans hidden too). Before: 1.5–3.9:1. After: stronger scrims, a new
    `right` scrim for the right-set /legend beats, side scrims become a full 84 % wash under 768 px, and `.painted.tone-photo` lifts the
    bronze labels and grey captions to the antique gold and warm grey (unlayered, so it beats `.tone-photo`). Every text ≥ 5.9:1, large
    headlines ≥ 3.7:1, at 1440 and 390, light and dark theme. The /about creed and /safety doctrine take the full scrim (text runs across
    three columns). The probe was reverted: every painted slot is still `ready: false`.
  - **Review fixes:** the Arabian panel's hidden caption describes the picture actually shown (the interim is a Marwari); /history/marwar
    plates no longer state as fact an event they only evoke (treaty plate "Marwar and the Company", Haifa plate keeps "the records name the
    regiment, not the breed", the officer plate points to Sir Pratap Singh's own photographs) and the page note says the colour plates were
    painted for the page; grade names on /curriculum are real (sr-only h3) before the stamps press; Pushkar copy trimmed to what is
    established; chart labels re-placed (no overlap at 390); the dhow writes its transform directly and is placed on mount; the dither reads
    the latest observer entry, holds 24.0 fps (was 20), handles a failed load and stops resizing after a CORS failure, and cancels its
    download on unmount; `preload` for `priority`, no `sizes` without `srcSet`, `Link` for the India scroll's Pushkar link; leftovers
    (reconstruction tag CSS, stale comments) cleared.

- [x] **Session 1 Dec 2026 · The 38 delivered Gemini images installed** (owner's bsah-38-images.zip).
  - Gemini's visible sparkle (48 px, 96 px in from the bottom-right corner, alpha-blended) is reversed exactly with
    `scripts/gemini-unmark.py` and the measured alpha map `scripts/gemini-sparkle-alpha.png`; masters in output/gemini/, shipped WebP+AVIF.
  - Switched on: all 17 painted backdrops, all 8 dither pictures (the Arabian panel now shows the generated Arabian), the chart paper,
    the five Pushkar plates, /curriculum "Lesson by lesson" (cadets with their horses; the third-party credit line removed there) and
    /journal plate I (`journalKala`; /why keeps `kalaPortrait`).
  - Scrims re-chosen on the real paintings (dark, subject right): ten sections moved from the full wash to the left scrim so the
    painting shows; /fleet welfare and /cadets pathway keep the full wash. Measured on all 24 sections at 1440/390, light/dark:
    every body text ≥ 4.5:1, large ≥ 3:1; no 4xx under /images or /media.


- [x] **Session 2 Dec 2026 · The Sovereign Gallery on the homepage** (owner: ninth section, overriding the eight-section rule).
  - `components/sections/home/SovereignGallery.tsx`, between the three doors and the passport. The still shows first; OpenSeadragon is
    imported only near the viewport, never under Data Saver. Wheel zoom only after a click (page scroll is never captured), pinch on phones.
    "Take the tour" walks the manifest's chain (00 → A01 → B01 → C02 → C04 → D07 → D01); each work offers its zoom destinations as
    links; a disclosure lists all 51 by collection; full screen. GSAP glides on the house curve (zoom in log scale); a frontal work's
    native flat is laid over it on arrival. Reduced motion: instant jumps, nothing auto-plays.
  - Canvas and tiles in `public/gallery/` (about 20 MB): built on the TEMPORARY stand-in hall (`scripts/gallery/standin-hall.py`). When the
    AI-painted hall exists (needs OpenRouter credit), re-run compose.py and tiles.mjs; no code change.
  - Verified on the production build at 1440 and 390 px: tour, zoom-destination links, keyboard (Enter on a work flies to it, focus ring),
    wheel over the painting scrolls the page until clicked, reduced motion instant, Data Saver fetches no tiles, no horizontal scroll.

- [x] **Session 2 Dec 2026 · Home film to /legend, gold light on every button, /about photo out, animated "Across the sea lanes"** (owner's five screenshots).
  - **Film move:** the opening film (the "Skip intro" one) left the home page (`Hero.tsx`) and plays on /legend, above the Marwar Journey
    film (`HeroFilm` takes an `anchor`, so it keeps its Skip button; "top" was the home anchor). The home page has no hero video; the
    first-visit intro overlay and the Command Terminal's background video are unchanged.
  - **Buttons:** every call to action carries BrassBorder's slow gold travelling light: `Cta` solid and ghost (via the `BrassLink` client
    wrapper, since a server module cannot pass `next/link` down), the three home closing buttons, the header Enrol pill, the /legend and
    journey pills, the door chips, the forms' submit buttons, the gallery controls. Filled gold buttons take the `night` token for the light
    (gold on gold would vanish). Text links, icon controls, tabs and staff tools (admin, instructor, account) are unchanged.
  - **/about:** the six truths run without the photograph.
  - **Across the sea lanes (Desert Ancestry scene 02):** a 24 s antique chart film (engraved water-lines, hachured hills, dhows and carracks,
    a sea serpent, a compass rose; dhows sail Aden and Muscat to Gujarat and Sindh, a caravan of horses crosses the passes to Marwar) with
    its own song. `scripts/sea-lanes/chart.html` is a pure function of time; `render.mjs` steps it at 30 fps in headless Chromium and
    muxes the score (wide 1600x900, 4.6 MB; tall 720x900 for phones, 2.3 MB). `SeaLanesFilm` plays it in the frame: still first, nothing
    downloads until Play, plays once to the end, and `CurtainChapters` holds the curtain on the frame while it plays (Skip lets go; it
    pauses if scrolled out of view). Verified at 1440 and 390 px: scrolled 2,853 px mid-play and the scene held; ended at 24 s; the curtain then
    followed the scroll; Skip released it; reduced motion shows the stacked frame with Play and requests no video.
    Found and fixed while driving it: the frame's dark gradient sat on top of the film and swallowed clicks.
  - **Song:** "Sovereign of the Marwar" (the owner-supplied score), 10 to 34 s, a later passage than the Illustrated film's. The Pixabay track
    planned for it ("India Epic Cinematic Music") cannot be downloaded from the build environment, so it is not a new song: re-run
    `render.mjs --score <file> --start <s>` with another track. Credits: `public/audio/LICENSES.md`, the footer.
  - **Painted version:** Gemini prompt 49 `map-antique-base` is in the pack and jobs. Image generation needs OpenRouter credit (still $0) or
    the Gemini app; the code-drawn chart is the working version until then.
- [x] **Session 2 Dec 2026 · The owner's 17 replacement images, two pasted pictures and the gallop film** (owner: "replace those images as
  well … and the last video, add this and replace the Arabian image with this Arabian video horse one").
  - **Images** (`bsah-replacement-images-17.zip` + two pictures pasted into the chat; `scripts/install-replacements.mjs` ships them as WebP q82 +
    AVIF q55 under new file names, long edge at most 2048 px): the four tent-pegging steps (`pegApproach/Align/Lift/Carry`, one scene so the
    morph reads as one ride); four stall-camera pictures, one per /fleet feed (`cctvShoorveer/Ranbanka/Zilzal/Gajraj`, replacing one still cropped
    four ways) and the curtain's "Watched at night" frame; the six-stall exterior and the stall interior on /schools (`schoolStallsExterior/Interior`,
    replacing `schoolStables`); the cavalry saddle and the stainless stirrup irons on /equipment (4:3, replacing 2:3 stills; slides take an optional
    `position`); Shoorveer's studio portrait (registry, spotlight, curtain); the two history posters. Of the ZIP's 17, `curriculum-formation` and
    `lore-hair-whorls` are not used: the owner chose the two pasted pictures instead (`currFormation` four cadets abreast at sunset, `journalWhorl`
    the grey Marwari under the lantern arch). The curriculum caption's alt text is rewritten to match.
  - **Gemini's sparkle:** the fixed 48 px mark 96 px in from the bottom-right is reversed exactly. Its opacity is not the same in every image:
    `peg-3-lift` and `peg-4-carry` carry it about 1.6x as strong, which left a visible ghost at gain 1 (found by looking, not by the script).
    `scripts/gemini-unmark.py --fit` now fits the gain per image (0.86 to 1.64 here) and all 17 corners are clean at 4x contrast stretch.
  - **History posters are portrait (3:4); the openings are landscape.** `StoryPoster` has a portrait mode: from `lg` the whole painting stands in a
    frame, full height and 120 px clear of the nav, on a dimmed, blurred 48 px copy of itself (`backdrop`, a new optional ledger field); below `lg` it
    is shown whole at the top under the nav with the title on plain canvas below it. A first version filled the phone screen and measured 3.9:1 on the
    small label (under AA 4.5): fixed by putting the text on the canvas, not on the art. Measured now: wide 6.7 to 7.0:1, phone 8.3:1. The
    ledger entries (IN-POSTER, WO-POSTER, version 3) carry the new files, sizes, focal points, alt texts and a review that notes the India plate is
    an illustrated poster, not the miniature manner of the scrolls under it.
  - **/fleet camera labels:** the new frames have bright whitewashed walls at their edges; a dark wash top and foot holds the monitor's labels (5.3 to 6.6:1).
  - **Not done:** Shoorveer's *relit* plate (`lib/content/relight.ts`) still uses the old picture, because its depth map comes from the picture and
    `scripts/make-depth.py` needs a model file (huggingface.co is blocked here, and scipy and onnxruntime are missing). Until it is rebuilt the site shows two
    different Shoorveers. Copy notes for the owner: the "Biometric Equine Stalls" card says "timber stabling" over a picture of whitewashed brick
    under a metal roof; in the camera set Zilzal (jet black in the registry) shows pale and Gajraj (dapple grey) dark, which night vision allows.
  - **Gallop film on /legend** (replaces the Arabian dither panel; `GallopPanel`, `gallopFilm` in `lib/content/desert-ancestry.ts`). The owner's clip
    (15 s, 1280x720) is a black horse in harness galloping through a ruined, smoking WWI-style battlefield, ending on a close view of its eye: **not an
    Arabian horse and not the desert**, so its caption, title and alt say what it shows (a test forbids "Arabian", "desert", "Marwari" in them) and the
    owner is told. Encoded 1280x720 (4.2 MB) and 854x480 for phones (2.0 MB), loudness brought from -14 to -18.1 LUFS, poster 23 KB. Behaviour (driven
    in Chromium at 1440 and 390): no request at the top of the page; loads when within half a screen; muted, looping, plays only while at least a third
    is on screen and the tab is visible; sound button; pause button (a user pause survives scrolling away and back); reduced motion and Data Saver
    show the poster with a Play button and download nothing until it is pressed. Source and licence of the clip are unknown: `public/audio/LICENSES.md`.
    The `desert-ancestry` dither slot is retired (the recipe stays; `legend-arabian.webp` is kept, unused); Gemini prompt 15 is marked superseded.
  - Tests: `tests/replacement-images-1202.test.mjs`, `tests/gallop-film.test.mjs`; `tests/backdrops.test.mjs` updated.
- [x] **Session 3 Dec 2026 · Main green again after PR #43** (CI went red when #43 merged on 2 Dec).
  - **Real layout bug:** the gold travelling light (`BrassBorder`) draws its canvas 24 px outside each button, so a button near the right
    edge widened the page: `/schools/mou` and `/verify` scrolled sideways by 7 px at 390 px. `<main>` now has `overflow-x: clip`
    (no scroll container, so sticky and pinned scenes are untouched). Probed at 390 px: 0 px on `/`, `/schools/mou`, `/verify`, `/parents`,
    `/legend`, `/fleet`, `/equipment`, `/schools`, `/about`, `/tournaments`; the light still shows round the buttons.
  - **e2e checks follow the owner's 2 Dec changes:** the /legend check looks for the sea-lanes film and the gallop film instead of the
    drawn map's "Arabian Sea" label; the opening-film checks look on /legend (`section#opening-film`, 2:1, never reported failed after 13 s)
    and confirm the home page no longer carries it. `npm run test:e2e`: 28 passed, 0 failed.
  - **CI had no ffmpeg:** the gallop and sea-lanes tests measure the films with `ffprobe`/`ffmpeg`, which the GitHub runner lacks. The
    `verify` job now installs ffmpeg; without it those two checks skip and say why (the sea-lanes weight budget runs either way).
  - The invalid `scripts/gemini-jobs.json` left by a web-editor merge was repaired by the other session (PR #46).
- [x] **Session 3 Dec 2026 · Sovereign Gallery removed from the website** (owner: "remove this section and painting from the website").
  - Gone: the homepage section (`app/page.tsx` is back to eight sections), `components/sections/home/SovereignGallery.tsx`,
    `lib/content/sovereign-gallery.ts`, `types/openseadragon.d.ts`, `tests/sovereign-gallery.test.mjs`, the 537 shipped deep-zoom files in
    `public/gallery/` (20 MB), and the `openseadragon` package. `CLAUDE.md` says eight sections again.
  - Kept, not on the site: the owner's 51 source artworks and the build scripts in `scripts/gallery/`, and `docs/reference/sovereign-gallery.md`
    (now marked removed). Everything is also in git history, so the section can be restored from the commit before this one.
  - Checked on the production build: no gallery section, no OpenSeadragon, no gallery text on `/` at 1440 and 390 px, no errors, no sideways
    overflow; the other home sections are unchanged and in order. Lint 0 errors, types, 515 tests, e2e 28/28.
- [x] **Session 3 Dec 2026 · Two new cadet pictures on the home page** (owner: "replace them where on the home page with the white shirt guy").
  - The two home-page pictures showing the white-shirt cadet were the Campus Partnership door (`schoolPartnership`) and the interschool circuit band
    (`bgCharge`). The owner's first picture (navy jacket, students at the rail) is now the door; the second (navy blazer and tie) is the circuit band.
    Prepared as before (`scripts/install-replacements.mjs <dir> pasted-home-door pasted-home-circuit`; the second one carried the sparkle at 1.76x,
    fitted and checked clean): `media/school-partnership-v2` and `media/bg-charge-v2`, WebP + AVIF, 928x1152.
  - The circuit band has its own new key `homeCircuitCadet` (frame now square, so the whole rider shows); `bgCharge` stays on /tournaments, whose caption
    describes a lance at the peg. Checked at 1440 and 390 px. Lint 0 errors, types, 516 tests, e2e 28/28.
- [x] **Session 5 Dec 2026 · Full security audit and production hardening** (owner: "make it production"; branch `security/audit-2026-12-05`).
  - Re-audited `main`; fixes in code (outbound URL allow-lists, rate limiter fails closed for sign-in kinds, sanitised applications search,
    allow-listed database messages, `server-only` on 14 modules, `lib/env.ts` start-up check, Spline/ogl removed with their CSP origins, robots).
  - Live database (owner approved): 001600, 001800, 001900 and the new 002200 applied; seed accounts banned; 002300 prepared for after the deploy.
  - New tests: `tests/security-{authz-coverage,env,rate-limit,input,config}.test.mjs` (39), `supabase/live/tests/95`, `96`, `run_as_applied.sh`,
    `scripts/security-bundle-scan.mjs` (CI) and `scripts/security-live-probe.mjs` (read-only, output kept out of the repo).
  - `npm test` 555/555, SQL 235/640/683, lint 0 errors, types, build, bundle scan clean, `npm audit` 0. Screenshots at 390 and 1440 of
    `/science`, `/command` and `/admin/login`; reduced motion and focus checked. Report: `docs/security/SECURITY-AUDIT.md` §0.
- [x] **Session 15 Dec 2026 · The empty band under the nav** (owner's screenshot of /command; branch `claude/fix-hero-band`).
  - Cause on /command: the 16:9 guide film sat in a desktop box taller than 16:9 with `object-contain`, on a flat hard-coded `#e8c1a5`, so about
    190 px of flat cream showed between the bar and the picture at 1440x900 (a seam, since the film's own backdrop is a soft gradient).
  - Fix: the film box is now exactly 16:9 (`aspect-video`, width `min(88%, (100svh - bar padding) x 16/9)`), in the flow, right-aligned, with its left and
    top edges fading into the cream; the section is as tall as the film. The cream is the new fixed token `--color-guide-cream`
    (`bg-guide-cream`); no hex is left in `CommandHero` or `CursorScrubVideo`. The cartoon guide itself is unchanged (owner: keep it, fix the layout).
  - Dark theme (found while checking): the hero's headline and body were light on the film's cream (every tone scope flips to dark inks). The section
    is now `guide-light`, which keeps the light-scope inks in both themes.
  - Same gap elsewhere: a read-only CSS audit of every chapter title card found /command as the only flat-colour letterbox. /cadets had a blank band
    (photo stopped at 76svh, bottom-aligned): the photo now fills the card under the bar and the headline is centred beside it. /safety, /parents,
    /science and /anatomy start at the bar and showed no sliver after scrolling.
  - `tests/hero-band.test.mjs` (4). Checked at 1440x900, 1024x768, 1366x768, 1440x1200, 1920x1080, 768x1024 and 390x844; dark theme and reduced motion on
    /command. Lint 0 errors, types, 585 tests, e2e 30/30, contrast 0 below target on /command and /cadets in both themes.

## Session 13 Dec 2026 · The cowboy picture shown whole; faster on slow and low-memory Android phones

Prompted by a visitor's comment the owner forwarded ("it will be awesome if the image is completely visible") and the owner's ask to make the site faster on Android phones.

- **The Command's guide (the cowboy and his horse) is never cropped.**
  - **The cause:** the home-page box was 16:9 with a `max-height` cap, and the film filled it with `cover`. A short laptop window (1366 × about 650) lost the heads, and phones (a square box) lost the tail and the barrel. A dark fade also sat over the boots.
  - **The fix:**
    - The box is always exactly 16:9 and narrows through its width.
    - The film is fitted with `contain`.
    - It sits on a band of its own painted backdrop, with 4% soft side edges.
    - The fade is gone.
  - The same rule applies on /contact. /command's phone fade is narrowed from 24% to 6% so it no longer touches the hat.
  - **Checked in a browser** (home, /command, /contact at 390×844, 1366×650 and 1440×900, light and dark): the drawn film equals its box every time, nothing cropped.
  - **Guard:** `tests/command-guide.test.mjs`.
- **Lite mode** (owner's decision, 13 Dec 2026).
  - **Who:** Data Saver, a 2G or 3G link, or 2 GB of memory or less. Chrome on Android reports these; Safari and Firefox report nothing and are unchanged.
  - **What it does:**
    - Skips the loader and the intro film, so the page shows as soon as it draws.
    - Keeps films on their posters.
    - Keeps the still medal instead of the WebGL model.
    - Leaves out the gold button light.
  - **Code:** the rule is `isLiteDevice` and `liteTest` in `lib/motion/save-data.ts`, used by both head scripts (`lib/opening/boot.ts`, `intro-boot.ts`). The flag is `<html data-lite>`.
  - **Guard:** `tests/lite-mode.test.mjs`.
- **Cowboy film on phones:**
  - A 640 px copy, every frame still a keyframe (`public/video/command-scrub-sm.mp4`): 1.2 MB instead of 5.7 MB.
  - Fetched only on the first touch inside the section; until then only the 46 KB poster loads.
- **Measured** with `scripts/measure-mobile.mjs`: Pixel 7 profile, 1.6 Mbit/s, 4× slower CPU, lab numbers.
  - The script now reports "shown", the time the visitor can see the page, and takes `--lite`, which emulates 2 GB of memory.

  | Page | Shown, before → lite | Bytes before scrolling, before → lite | Script, before → lite | Blocking time, before → lite |
  |---|---|---|---|---|
  | `/` | 4.7 s → **2.1 s** | 2.7 MB → **1.3 MB** (the opening film is skipped) | 420 → 420 KB | 0.15 → 0.06 s |
  | `/parents` | 5.0 s → **2.2 s** | 1.26 MB, same | same | 0.17 → 0.10 s |
  | `/contact` | 4.9 s → **2.2 s** | 1.04 MB, same | same | 0.07 → 0.08 s |
  | `/schools` | 4.8 s → **2.1 s** | 1.28 MB, same | same | 0.21 → 0.30 s |
  | `/tournaments` | 5.8 s → **2.2 s** | 2.8 → **2.45 MB** | 954 → **685 KB** | 2.8 → **0.29 s** |

  - Fast phones and computers: unchanged within noise (shown 4.7–5.8 s, the approved opening).
  - The /schools hero is a map drawn by script, so it stays dark until the script arrives either way.
- **Not done:**
  - Fonts: `next/font` preloads a whole family, so dropping one 30 KB italic file would mean splitting the label font.
  - /schools 3D on tap: the 3D campus (`CampusExperience`) is no longer on any page, so there was nothing to change.
- **Checks:** lint 0 errors, typecheck, `npm test` 589/589, build, e2e 30/30.
  - A phone fetches no cowboy film until touched, then the small copy. Desktop keeps the full film.
  - Real Android and iPhone checks remain (`docs/MOBILE_AUDIT_2026-12-04.md`, end).
- [x] **Session 18 Dec 2026 · The chairman's Master Website Update Document, SEO and social groundwork** (branch `claude/master-brief`).
  - Owner's decisions: soften the Polo copy's unsourced figures; fact-check the named custodians and flag mismatches instead of
    rewording them; keep the two spoken scripts internal; the Chapter Compass inside the home's closing section with real chapter
    numbers; a `/card` link for the NFC cards; the official number on the site and in the schema; keyword titles, descriptions and
    subheadings, but not the H1 headlines.
  - **Custodians of the Line** (`/heritage/marwari-revival`, sub-page of chapter 01, Heritage menu, sitemap): title card with the
    owner's studio Marwari, the tribute column for Thakur Raghuvendra Singh Dundlod and the IHSI, the stewards, the hand-off.
    Copy verbatim (`lib/content/custodians.ts`). **Fact-check** (`docs/audits/PRELAUNCH-FACT-CHECK.md`): six points not
    supported as written ("Bonnie Sir", "Secretary General", "Sindhi", Francesca Kelly as a founder, "A.H.A.A." for "S.A.H.A.A.",
    the AIMHS year): left unchanged by instruction. After review, the page sat behind `CUSTODIANS_PUBLISHED = false`
    (`lib/content/custodians-status.ts`): not found, noindex, and out of the sub-pages, Heritage menu, site index, sitemap and
    compass (whose heritage stop opens /history/marwar meanwhile), so the rest of the PR can merge; a test refuses `true` while a
    fact-check row still says *Decide*.
  - **/director:** "Leadership & Direction" with Mir Raza Ali Khan, Director, Operations & Athletics (verbatim, no photograph).
  - **/stpci:** the Tent Pegging Revival introduction, a Polo and tent pegging comparison table, and For schools / For cadets /
    For parents & principals tabs (roving tabindex, arrow keys). Figures reworded (99%, 6–12 months, "hundreds of cadets",
    "certified instructors"). Scripts and the commercial argument: `docs/reference/stpci-scripts.md`.
  - **Home:** the Chapter Compass under the finale, in §8 (still eight sections): five stops with their chapter numbers and
    titles from `site.ts` (01, 08, 16, 15, 11) and the brief's labels as descriptions.
  - **Revenue share:** no public page names it now (/schools, /sovereign-ledger, /command, the /schools/access gate); the figures
    and the MOU stay behind the board code.
  - **NFC:** `/card` → `/?utm_source=nfc&utm_medium=card` (307). A site-wide first-visit capture (`FirstTouch`) keeps the tag for
    the tab, so an enquiry made later from another page still records the tap.
  - **NAP and social:** `entity.phone` +91 94922 79786 in the footer, on /contact and in the schema (now
    `EducationalOrganization` + `SportsActivityLocation`); `social` slots for Instagram, YouTube, LinkedIn and Facebook, empty
    until live (footer row and `sameAs` appear only then). `tests/seo.test.mjs` updated.
  - **SEO copy:** new titles and descriptions for home, /parents, /schools, /stpci, /tournaments, /fleet and the heritage page;
    keyword subheadings on /parents, /schools and /tournaments; phrases in the home and /fleet opening lines.
  - **Listings kit** (`docs/LISTINGS_KIT.md`): NAP, handles, bios within each platform's limit, categories, links, step lists,
    and a text-free circular profile mark (`docs/brand/social/`). Both existing logo artworks have spelling errors
    ("CONSTENCY"; "DOMINUS EQU", "SCHOOL, TENT PEGGING"): flagged for the designer.
  - **3D and demo check** (software rendering, no GPU in the container): /anatomy, /schools, /fleet, /app and /parents run at
    54–60 fps with no long tasks at 1366×768 and 1024×1366; **/statue** ran at about 11 fps (laptop) and 4 fps (tablet) with
    half-second long tasks. Needs a check on a real laptop and tablet before the meetings.
  - `tests/master-brief.test.mjs` (7). Lint 0 errors (16 warnings, as on main), types, build, `npm test` 600/600, e2e 30/30,
    contrast 0 below target on /, /heritage/marwari-revival, /director, /stpci, /contact, /parents and /schools in both themes,
    link crawl of 51 sitemap pages: no broken links or anchors. Screenshots at 1440 and 390; keyboard (tabs, compass links) and
    reduced motion checked.
- [x] **Session 18 Dec 2026 (later) · Custodians of the Line published** (branch `claude/publish-custodians`).
  - Sting's decision: publish, correcting only what the sources contradict. `CUSTODIANS_PUBLISHED = true`: the page is a listed
    sub-page of chapter 01, in the Heritage menu, the site index, the sitemap and the home Chapter Compass, and is indexable.
  - Corrections: "Bonnie Sir" → "Bonnie"; "co-founder and Secretary General" → "a founder member and office-bearer"; "Sindhi" →
    Manipuri, Spiti and Zanskari; "A.H.A.A." → "S.A.H.A.A. Imam"; Francesca Kelly → "an early associate of the society". The AIMHS
    year (1998; a 2022 article says 2003) is unchanged and flagged. Every change is listed in
    `docs/audits/PRELAUNCH-FACT-CHECK.md` ("Changes made to the chairman's copy") for the chairman to approve or reverse; to take
    the page down, set the switch to false.
  - `tests/master-brief.test.mjs` (8): the pending-row guard now matches only "Decide:", and a new test pins the corrected copy.
