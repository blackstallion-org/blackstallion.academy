# Accessibility and SEO static sweep, 9 Dec 2026

Scope: `app/**`, `components/**`, `lib/**` source on branch `finish/20261209`. Source-level only: no browser, no screen reader,
no build, no Lighthouse. The checks that can be repeated are in `tests/static-sweep.test.mjs` (11 tests, all pass).

## What was checked and what was found

| Check | Method | Result |
| --- | --- | --- |
| Title, description and canonical on every public page (own file or a layout above it) | script over all 60-odd non-admin, non-dev pages; test 1 | All present. Only defect: `/p/[token]` (noindex) inherited the root canonical `/`. **Fixed**: `canonical: null`, as the other noindex pages do. `/login` is a redirect; `/` takes its metadata from the root layout. |
| One `h1` per page | the page's imported sources searched for `<h1>`, `as="h1"`, `headingAs="h1"` | `/motion-lab` had no h1 (its `Headline` defaults to h2). **Fixed**: `as="h1"` (no visual change: size comes from `size`). `/stills` (noindex test page, not in menus or sitemap) has no h1 or `<main>`: **left**, listed as an exception in the test. Pages showing two `<h1>` literals in their source (`/legend`, `/history/*`, `/story/*`, `/tournaments`, `/schools/access`, `/sovereign-ledger`) hold them in mutually exclusive branches (for example `afterPoster`); **not verified in a browser** that exactly one renders. |
| Image `alt` | every `<img>`/`<Image>` has `alt`; `FilmImage` takes its alt from `lib/content/media.ts`, so every entry there was checked | All have meaningful text, except `dustPlume` and `dustWall`, which are decorative screen-blend layers (`alt=""` by design). Decorative `<img alt="">` tags already omit the description; `aria-hidden` is redundant on them and was not added. |
| Form controls | every `input`, `select`, `textarea`: label wrapping, `htmlFor`, `aria-label`, or a honeypot | No unlabelled control. Honeypots (`LeadForm`, `VoteForm`) are `aria-hidden` and `tabIndex={-1}`. |
| Error text tied to fields | `aria-invalid` / `aria-describedby` | `LeadForm`, `LeadFormExtras`, `AccessForm`, `VoteForm`, `ApplyForms` were already tied. The MOU form (`MouGenerator`) set `aria-invalid` but listed errors in one alert with no link to the field. **Fixed**: each error line has an id and its field has `aria-describedby`; the border colour now uses the same field key as `aria-invalid` (it used a different key for name and school). Other admin forms show a single alert message: **left**. |
| `tabIndex` greater than 0 | grep and test | None. |
| Links to missing routes | 68 distinct literal internal paths against the `app/` tree and `next.config.mjs` redirect sources | None broken. `/terms`, `/refunds`, `/safeguarding` exist as routes but answer "not found" while `lib/content/legal-status.ts` holds them back; the footer and sitemap already leave them out. Dynamically built links (template strings) were not checked. |
| Real buttons/links, visible focus | not swept statically beyond `tabIndex` | **Not checked**: needs a keyboard pass in a browser. |

## Not checked

Colour contrast beyond `tests/contrast-tokens.test.mjs`, heading order below the h1, landmark structure, live-region behaviour, reduced-motion in each
scene, screen-reader output, structured data, sitemap contents. None of these were run.
