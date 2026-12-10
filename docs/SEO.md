# Search engines: how the site is found (SEO pass, 9 December 2026)

Google Search Console reported the home page as "unknown, not indexed". There were two causes:
1. `robots.txt` said `Disallow: /` to every crawler. The switch `NEXT_PUBLIC_ALLOW_INDEXING` was never set in Vercel.
2. Every canonical tag and every sitemap address named `blackstallion.academy`, but that address 308-redirects to
   `www.blackstallion.academy`. Each URL handed to Google was therefore a redirect.

Both are fixed in code. The owner made two decisions on 9 Dec 2026:
- **www is the main address.**
- **The production deployment is indexed automatically.**

## How it works now

| What | Where | Behaviour |
| --- | --- | --- |
| Main address | `lib/seo/site.ts` → `SITE_URL` | `https://www.blackstallion.academy`. It is used for canonical tags, the sitemap, robots.txt and structured data. It is fixed in code, not taken from the environment. |
| Who may index | `lib/seo/site.ts` → `indexingAllowed()` | Allowed on Vercel production (`VERCEL_ENV=production`). Previews and local builds are blocked. `NEXT_PUBLIC_ALLOW_INDEXING=0` blocks everything; `1` forces indexing. |
| robots.txt | `app/robots.ts` | When indexing is allowed it lets crawlers in, names the www sitemap, and keeps out the private areas: admin, account, enrol, sign-in, passport links, APIs, test benches and the board brief. |
| vercel.app addresses | `next.config.mjs` | Every `*.vercel.app` host (previews and the production alias) sends `X-Robots-Tag: noindex`, so only the real domain is listed. |
| Sitemap | `app/sitemap.ts` | Public pages only, all on www. Journal posts carry their real dates; no other dates are invented. |
| Private pages | page metadata and `proxy.ts` | `noindex` on admin, account, enrol, sign-in, sovereign, the apply forms, `/p/<token>`, `/verify/<code>`, motion lab, stills and the film credits. The login redirects and APIs send `X-Robots-Tag: noindex`. |
| Titles and descriptions | each page's `metadata` | Titles are at most 60 characters with the " · Black Stallion Academy" suffix; descriptions are 100–160 characters. `tests/seo.test.mjs` enforces both limits. |
| Structured data | `lib/seo/schema.ts`, `components/seo/` | `WebSite` on every page. `EducationalOrganization` on `/`. `BreadcrumbList` on the history, story, journal, hub and tournament pages. `Article` on journal posts. |
| Links crawlers can follow | `/site-index` (linked in the footer) | Every public page as a plain link. It is built from `lib/content/site.ts`, like every menu. |
| Intro film | `lib/opening/crawler.ts` | Search-engine crawlers skip the intro film and the loader. The page content is the same; only the animation is left out. |
| App icons | `app/manifest.ts`, `public/icons/` | The name and icons shown when the site is added to a phone's home screen. |

Structured data holds only facts the site already states:
- the names
- Hyderabad, Telangana, India
- contact@
- the founder
- what the academy teaches

**Add these once they exist** (in `organizationJsonLd()`):
- the street address and postcode
- the phone number
- the founding date
- `sameAs` links to the official Instagram, YouTube, LinkedIn and Facebook pages and to the Google Business Profile

Never add ratings, reviews or prices that are not real.

## Checks

- `npm test` runs `tests/seo.test.mjs`. It checks the gate, the robots rules, the sitemap, the canonical address, the
  structured data, the title and description limits, and the crawler pattern.
- `npm run test:e2e` runs `scripts/seo-check.mjs` against a production build. It fetches every sitemap page as a crawler
  would and checks for: HTTP 200, one `<h1>`, a title and description, a www canonical, no noindex, and JSON-LD that parses.
- On the live site, from any computer: `node scripts/seo-check.mjs --base https://www.blackstallion.academy`.

## What only the owner can do (in this order)

1. **Merge the pull request.** Vercel deploys `main` to production. Then check:
   - `https://www.blackstallion.academy/robots.txt` shows `Allow: /` and the www sitemap.
2. **Vercel → Settings → Domains:**
   - Keep `www.blackstallion.academy` as the production domain.
   - Keep `blackstallion.academy` redirecting to it (308). This is how it is set today.
   - Set `NEXT_PUBLIC_SITE_URL` = `https://www.blackstallion.academy` (Production) so e-mail links use the same address.
3. **Google Search Console:**
   - Use a **Domain** property (it covers www and the bare domain), or add the `https://www.blackstallion.academy/` URL-prefix property.
   - Sitemaps → submit `https://www.blackstallion.academy/sitemap.xml`.
   - URL Inspection → `https://www.blackstallion.academy/` → "Test live URL" → "Request indexing". Do the same for
     `/parents`, `/schools`, `/curriculum`, `/safety` and `/tournaments`.
   - The first pages usually appear within a few days to two weeks. Search Console's "Pages" report shows progress.
4. **Bing Webmaster Tools** → "Import from Google Search Console". This also covers DuckDuckGo and Yahoo, which use
   Bing's index. Submit the same sitemap.
5. **Google Business Profile** (free, business.google.com):
   - Category "Riding school" (or "Equestrian club"), the Hyderabad address, phone, hours and photos.
   - This is the single biggest lever for the brand search and for "horse riding near me" in Hyderabad.
   - Send the profile link and the official social media links to the developer for `sameAs`.
6. **Directories and links:**
   - List the academy, with the same name, address and phone, on Justdial, Sulekha and Lyfskills (they rank on page one for
     riding searches in Hyderabad).
   - Get listed by the STPCI, the EFI where possible, and partner schools' websites.
   - Each link from a school or federation page helps more than any on-page change.
7. **Optional:**
   - Vercel → Speed Insights → enable, then `NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS=1` (Production). This gives Core Web Vitals
     from real visitors, with no extra code.
   - `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` only if you verify with a meta tag instead of DNS.
8. **Launch security:** key rotation (S9) and the staff authenticator (SECURITY-AUDIT §0.5) are still recorded as open.
   The owner chose to index the site before they are closed; finish them anyway.

## Strategy: ranking for the brand and for riding searches

### 1. The brand name

There is another "Black Stallion Academy" (Black Stallion Horse Riding Academy, Kochi), plus a football club and a film
of the same name. So:
- **Lead with the full name**, "The Black Stallion Academy of Horsemanship", and "BSAH". The home title is "Black Stallion
  Academy of Horsemanship · Horse Riding India".
- **Tie the name to Hyderabad.** It appears in the description, the structured data and the Business Profile.
- **Match the profiles.** The Google Business Profile, social profiles and directory listings must use exactly the same
  name. Linking them with `sameAs` lets Google build a knowledge panel for this academy rather than the Kochi one.
- Search "Black Stallion Academy of Horsemanship" in Search Console after two weeks. It should be position 1. The shorter
  "Black Stallion Academy" will follow as the profile and links grow.

### 2. Riding searches: which page targets which search

| Search (intent) | Target page | Already on the page |
| --- | --- | --- |
| horse riding for kids / children Hyderabad (local, buy) | `/parents` | ages 6–17, on-campus batches, fees, admissions |
| horse riding classes / lessons Hyderabad (local, buy) | `/parents`, `/contact` | the enrol path |
| horse riding in schools, equestrian programme for schools (B2B) | `/schools` | campus model, the brief |
| horse riding safety for children (research) | `/safety` | instructors, certified gear, vet checks |
| horse riding curriculum / levels (research) | `/curriculum` | four ranks, fifteen pillars |
| benefits of horse riding for children (research) | `/why`, `/science` | posture, attention, calm (claims ledger "Yes" rows only) |
| tent pegging, tent pegging India, school tent pegging (sport) | `/tournaments`, `/stpci` | the circuit and the council |
| Marwari horse, Marwari horse history (heritage) | `/legend`, `/history/marwar`, `/fleet` | eight centuries, the revival |
| Maharana Pratap Chetak, Rani Lakshmibai horse, Bucephalus (heritage, high volume) | `/story/*` | the painted scrolls |
| Pushkar horse fair (heritage, seasonal: Kartik) | `/history/pushkar` | the miniature page |

### 3. What to publish next (one journal post a month is enough to start)

Each post links back to `/parents` or `/schools`. Ideas:
- "What age can a child start horse riding?"
- "What does a first riding lesson look like?"
- "How safe is horse riding for children?"
- "What is tent pegging?"
- "Marwari vs Kathiawari"
- "Horse riding in Hyderabad: a parent's guide"

Use only claims from the Blueprint Part 9 "Yes" rows. Each post gets its date, a cover image and a real author line.

### 4. Speed (Core Web Vitals)

Lab scores on phones are 72–79 (`docs/perf/`). The home page's intro film no longer runs for crawlers. Next steps, in order:
- Turn on Speed Insights to see real-visitor numbers.
- Keep the phone image budget (`tests/mobile-budget.test.mjs`).
- Consider a lighter first screen on `/` for phones.
