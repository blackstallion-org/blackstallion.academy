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
- the official telephone, +91 94922 79786 (since 18 Dec 2026; also printed in the footer and on /contact, the same NAP as
  every listing)
- the founder
- what the academy teaches
- the type: `EducationalOrganization` and `SportsActivityLocation` (a LocalBusiness), so local riding searches can match it

**Social profiles (`sameAs`):** fill the profile's URL in `lib/content/site.ts` → `social` (Instagram, YouTube, LinkedIn,
Facebook). That one edit adds it to the footer and to `sameAs`; empty slots appear nowhere. Add the Google Business Profile
link the same way once it exists.

**Add these once they exist** (in `organizationJsonLd()`):
- the street address and postcode
- the founding date

Never add ratings, reviews or prices that are not real.

## Checks

- `npm test` runs `tests/seo.test.mjs`. It checks the gate, the robots rules, the sitemap, the canonical address, the
  structured data, the title and description limits, and the crawler pattern.
- `npm run test:e2e` runs `scripts/seo-check.mjs` against a production build. It fetches every sitemap page as a crawler
  would and checks for: HTTP 200, one `<h1>`, a title and description, a www canonical, no noindex, and JSON-LD that parses.
  Since 10 Dec it also checks:
  - the fields each structured-data type needs (WebSite, EducationalOrganization, BreadcrumbList and Article)
  - every internal link (a 200, or a redirect that ends on a 200)
  - that every sitemap page is linked from at least one other page
- On the live site, from any computer: `node scripts/seo-check.mjs --base https://www.blackstallion.academy`.

## Verified on the live site, 10 December 2026

The SEO change went live when PR #55 merged (`a78d04d`, 09:41 UTC). The live site was then fetched through Firecrawl, without a cache.
- **`robots.txt`:**
  - `Allow: /`
  - the private disallow list
  - `Host: https://www.blackstallion.academy`
  - `Sitemap: https://www.blackstallion.academy/sitemap.xml`
- **`sitemap.xml`:** 53 URLs, all on www. The journal posts carry their dates.
- **Home page:**
  - HTTP 200
  - title "Black Stallion Academy of Horsemanship · Horse Riding India" (renamed "Black Stallion Academy of Horsemanship
    Hyderabad" on 18 Dec 2026)
  - canonical `https://www.blackstallion.academy/`, no robots meta
  - WebSite and EducationalOrganization structured data, and the manifest is linked
  - the page check finds no problems
- **The other 52 sitemap pages:** see `PROGRESS.md`, session 10 Dec.
- **Hidden and supporting pages:**
  - `/admin/login` sends `noindex, nofollow`.
  - `https://blackstallion.academy/` lands on `https://www.blackstallion.academy/`.
  - `/manifest.webmanifest` answers 200.
- **Rich Results Test:** not run. Google's tool asks for a sign-in when driven by a script. The structured data is checked in code instead (`checkJsonLd` in `scripts/seo-check.mjs`). Run the test yourself, signed in, on `/` and on one journal post.
- **Indexing:** whether Google has indexed the site can only be read in Search Console (Pages report, URL Inspection). Nothing here measures it.

**Lighthouse, mobile, local production build with indexing on (10 Dec):**
- Scores are performance / accessibility / best practices / SEO.
- These are lab numbers from a test machine with no GPU. Numbers from real visitors need Vercel Speed Insights.

| Page | Scores | LCP | CLS |
| --- | --- | --- | --- |
| `/` | 72 / 100 / 96 / 100 | 8.1 s | 0 |
| `/parents` | 75 / 100 / 100 / 100 | 6.6 s | 0 |
| `/schools` | 72 / 100 / 100 / 100 | 6.7 s | 0 |
| `/safety` | 77 / 100 / 100 / 100 | 6.0 s | 0 |
| `/site-index` | 82 / 100 / 96 / 100 | 4.8 s | 0 |
| `/tournaments` | 37 / 100 / 100 / 100 | 12.7 s | 0 |

**Why `/tournaments` scores low:** its title card shows a turning 3D medal. On a machine without a GPU, the browser draws it in software, frame after frame. Google's page renderer has no GPU either.
- Since 10 Dec, search-engine crawlers get the still medal picture (`components/3d/ModelPlate.tsx`).
- Lighthouse run as Googlebot: `/tournaments` 71 / 100 / 100 / 100 with 210 ms of blocking time (was about 160 s); `/` 74 / 100 / 100 / 100.
- Visitors still see the 3D medal.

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
   - Send the profile link and the official social media links to the developer for `sameAs` (one edit in
     `lib/content/site.ts` → `social`).
   - Copy-paste text for every profile and listing: `docs/LISTINGS_KIT.md`.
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
  Academy of Horsemanship Hyderabad" (since 18 Dec 2026, so the name and the city sit together in the result).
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
