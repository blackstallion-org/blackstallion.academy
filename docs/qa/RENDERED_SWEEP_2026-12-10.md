# Rendered sweep, 10 December 2026

What ran: a production build (`npm run build`, Node 24.21) served by `next start` on 127.0.0.1 with every outside service
blanked (no Supabase, no lead webhook, indexing off), as `scripts/e2e-smoke.mjs` does. Every route in the server's own
`/sitemap.xml` plus `/login`, `/register`, `/verify`, `/vote`, `/stills` and one unknown address: **53 routes at 390, 768
and 1440 px, 159 page loads**, installed Chrome, reduced motion on. Per load: HTTP status, page errors, console errors,
visible `<h1>` count, horizontal overflow, broken eager images, an `<h1>` inside the top 80 px, and (at 390 and 1440)
axe-core 4 (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`; serious and critical only). The sweep script and its screenshots
stayed outside this repository. Nothing here was measured on a phone.

## Results

| | First run (before fixes) | After fixes |
|---|---|---|
| Status | 52 × 200, unknown address 404 | same |
| Page errors, horizontal overflow, broken images | none | none |
| Page loads with any finding | 110 of 159 | 63 of 159, all explained below (the second-round label fixes are in this commit; the final run is in the completion log) |

## Fixed (tests: `tests/a11y-render-1210.test.mjs`)

| Finding (axe rule) | Where | Fix |
|---|---|---|
| `aria-prohibited-attr`: animated lines carried their words only in an `aria-label` on a role-less `<p>`/`<span>`, the visible pieces were `aria-hidden`, so many screen readers read nothing | `components/motion/TextAnimate.tsx` (seen on `/equipment`, `/fleet`, `/verify`) | one `sr-only` copy of the words; the label is gone. Looks identical |
| `nested-interactive`: `role="img"` wrapped the stride scrubber slider, which hid the slider from screen readers | `components/sections/stride/MovementLab.tsx` (`/stride`, `/anatomy`) | `role="img"` and its description sit on the bars only |
| `scrollable-region-focusable`: the "What moves in each stride" table scrolls sideways on a phone but could not be reached by keyboard | same file | the scroller takes focus (`tabIndex=0`, `role="region"`, named by the table caption, gold focus ring) |
| `label-content-name-mismatch` (WCAG 2.5.3): the brand lockup's two lines had no space between them, so the home link's text read "Black StallionAcademy…" | `components/brand/Wordmark.tsx`; the admin entry header named the link "Black Stallion Academy, home" | a real space between the lines (no visual effect in the flex column); the admin label now matches the public one |
| same rule: sound toggle read "SoundOff" and was named "Sound: off. …" | `components/site/SoundToggle.tsx` | a space between the words; name "Sound off, choose what plays" |
| same rule: step buttons showed "Prev"/"Next" but were named "Previous point" | `components/sections/anatomy/SpecimenPlate.tsx` | "Prev point" / "Next point" |
| same rule: the film button showed "Play the film · N s" but was named "Play the film: <title>" | `components/sections/legend/GallopPanel.tsx` | "Play the film · N s: <title>" |
| `color-contrast` (small text, 4.5:1): footer chapter numbers 4.18 (gold at 80 %), `/command` chapter label 3.9 (brass on the peach panel), `/director` seat line 4.48 | `components/site/Footer.tsx`, `components/sections/command/CommandHero.tsx`, `app/director/page.tsx` | full gold (6.58 on ivory), gold on the peach panel (4.6), sand (7.9) |

## Not changed, and why

- **Inactive hoof letters** in the stride lab (`text-dust/50`, 2.15:1): the dimming *is* the information (which hooves are
  up). Reaching 4.5:1 needs about 90 % opacity, which nearly erases the on/off difference. Owner's design choice: for
  example strike-through or an outline for "up" plus full-contrast letters.
- **Home folio numeral** ("18", 64 px, 2.26:1): decorative page furniture, not content.
- **`/icons-of-valour` card label** (4.16:1): measured while the card was still fading in (`Reveal`); brass on ivory is
  5.59:1 at rest.
- **`/curriculum`**: its `<h1>` is screen-reader-only, so the "h1 inside the top 80 px" check is a false alarm.
- **`/stills`** has no `<h1>`: a noindex test page, already an exception in `tests/static-sweep.test.mjs`.
- **`/register` console errors** (`ERR_SSL_PROTOCOL_ERROR` on `/admin/login?e=unconfigured`): a prefetch is redirected
  because Supabase is blanked, and the site's security policy upgrades the follow-up to https, which a plain-http local
  server cannot answer. It cannot happen on the https site.
- The 16 lint warnings are unchanged from the 9 Dec baseline.

## Still to look at by eye

The three colour steps above (footer numbers, `/command` label, `/director` seat line), the stride table's focus ring,
and screen-reader output on a real phone (VoiceOver, TalkBack): untested on device.
