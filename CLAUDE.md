# BSAH website — instructions for Claude Code

@AGENTS.md

## Start here

1. Read **`docs/BLUEPRINT.md`** (the single source of truth: first principles, story pattern, design system, layout vocabulary, every page → section → copy, media manifest, claims ledger). Part 13 is the master prompt.
2. Invoke the project skill **`bsah-film-direction`** (`.claude/skills/bsah-film-direction/SKILL.md`) before building or editing UI.
3. Read the Next.js 16 docs in `node_modules/next/dist/docs/` for any API you touch (see AGENTS.md).

## Project

- **Entities:** Vicarius Infinitum Holdings Pvt Ltd (parent) → The Black Stallion Academy of Horsemanship Pvt Ltd (BSAH, operator) → School Tent Pegging Council of India (STPCI, governing council).
- **Domain:** blackstallion.academy
- **Stack:** Next.js 16 (App Router, `cacheComponents` + `partialPrefetching`), React 19, TypeScript strict, Tailwind CSS 4 (tokens in `app/globals.css`), `motion` (import from `motion/react`), Lenis, zod. React Three Fiber is installed for the optional 3D stallion. Supabase (staff auth, storage, lead intake) is coded; schema in `supabase/migrations/`, status in `PRODUCTION_READINESS.md`.
- **Big idea:** "An 800-year lineage, handed to your child." Three acts: **Legend** (hook) → **Citadel** (proof) → **Ledger** (convert).

## Direction: a film in eighteen chapters (formerly reels)

- The home page `/` is an **eight-section executive lobby** (owner's blueprint, 28 Nov 2026): hero, the BSAH difference, the stallion, the three doors, the passport and ranks, the interschool circuit, the Command Terminal, the closing call to action. The Sovereign Gallery (a ninth section, added 1 Dec 2026) was removed from the website on 3 Dec 2026 at the owner's request; its sources and build scripts are kept in `scripts/gallery/` and `docs/reference/sovereign-gallery.md`. Do not add sections to the home page; new material goes on its chapter.
- Every other page is one of **18 chapters** in the Chapters drawer (`lib/content/site.ts` → `reels`, owner's directive 29 Nov 2026; three acts of exactly six: The Lineage & The Horse, The Cadet & The Arena, The Citadel & Command). Pages merged into a chapter are listed in `subpages` and carry their chapter's number. Same grammar: **title card** (unique opening move) → **scenes** (each a different layout archetype, one signature moment) → **end card** (`components/film/EndCard.tsx`, hands off to the next reel).
- Two-voice headlines via `components/film/Headline.tsx`: INSCRIPTION (Noto Serif Display upright caps) + voice (Noto Serif Display italic, gold).
- Archetypes may appear once per page and at most twice across the site (Blueprint Part 4).

### Colour (tokens in `app/globals.css`, Blueprint 3.1)

Light by default (~70% warm editorial), with deliberate dark scenes (~30%) via the `.tone-dark` class. Token names are roles; values swap per scope:
night canvas #F3EDE2 ivory (dark #171513 charcoal) · umber #E8DECE parchment · ember #FAF7F0 raised · bone #30251E headline ink · sand #4D3C30 body · dust #6F5B4B captions · brass #7B5636 labels and rules (dark: caramel #B88A62) · gold #78472F chestnut, the one word that matters (dark: antique gold #C9A66B) · blood the war beat (once per page max) · frost only for the "digital crisis". Fixed brand colours: ivory, parch, chestnut, caramel, leather #493126, charcoal, antique.

Never hard-code a hex for UI; use the role tokens (SVG attributes accept `var(--color-…)` and `color-mix`). To make a section dark, add `tone-dark` (+ `bg-night` or `surface-leather`); never invert by hand. No cards on photographs; gradients (`shade-b`, `shade-l`, `shade-r`) hold the text. The only surface is `.plate`; documents use `.parchment`.

### Type (self-hosted, `lib/fonts.ts`)

| Role | Font | Class |
| --- | --- | --- |
| Headline line 1 | Noto Serif Display 400, upright tracked caps | `.t-inscribe` |
| Headline line 2 | Noto Serif Display ~420, italic | `.t-voice` |
| Story / body | Newsreader (italic = documentary voice) | default, `.t-story` |
| Labels, nav, buttons | Plus Jakarta Sans 600, normal width, caps, tracked | `.label` |
| UI text | Plus Jakarta Sans 450 | `.t-ui` |
| Numbers, codes | Martian Mono | `font-mono` |

Since 23 Oct 2026 (owner's request) the display face is Noto Serif Display and the UI face Plus Jakarta Sans; the
condensed blackletter (Pirata One) and condensed label width are retired. Kalnia and Mona Sans files remain but are unused.

Never use Cinzel, Cormorant, Playfair, Inter, Bodoni or Space Grotesk.

### Motion

Slow, weighted. Tokens in `lib/motion/tokens.ts` (house curve `[0.16, 1, 0.3, 1]`). Every scroll-linked `useTransform` input range goes through `r()` from `components/film/range.ts`. Pinned scenes use `components/film/PinnedScene.tsx` and must pass a `reducedFallback`. Reduced motion: no pinning, zoom, parallax or horizontal travel; text fades only; Lenis off.

### Media

All imagery is Higgsfield placeholder art keyed in `lib/content/media.ts` (prompts in Blueprint Part 8). Run `sh scripts/fetch-media.sh` on the Mac to download into `public/media/`, then set `NEXT_PUBLIC_LOCAL_MEDIA=1` in `.env.local`. `FilmImage` grades every still (`grade` prop) and shows a gradient until the file loads. Never use the Amigos images or the clip in `blackstallion images/`.

### Claims

Never publish the "No" rows of the claims ledger (Blueprint Part 9): no "40% cortisol", "300+ muscles", "permanently reverses tech-neck", "zero joint impact". Flag sample data as SAMPLE in code (comments, data fields), not on the page.

**No internal labels on public pages (owner, 1 Dec 2026).** Visitors never see editorial, review or production notes: no
"AI placeholder", "placeholder art", "illustration", "sample", "(sample)", "demo data", "illustrative", "flagged for clinical
review", "scientific review note", "supported evidence", "verified citation" or "to be confirmed". Reword a sample note as a true
statement (e.g. "Each campus confirms its own timetable") or drop it. Only two places keep a visible SAMPLE stamp, because they
show made-up records: the /verify demo passport record and the /app demo screens. Gated board documents keep their legal
"illustrative terms" wording. `tests/public-labels.test.mjs` enforces this.

### Navigation (owner's standing rules, 14 Nov 2026: do not repeat these mistakes)

- **One brand lockup, always whole.** Wherever the brand appears in a nav, menu, drawer or footer it is the crest plus
  `BLACK STALLION` with `ACADEMY OF HORSEMANSHIP` under it, as one link to `/`, rendered by `<Wordmark />`
  (`components/brand`). Never the top line alone, never typed by hand, never a second variant. If space is tight, shrink it;
  do not drop the second line.
- **Eighteen chapters in three acts (owner's directive, 29 Nov 2026).** `reels` in `lib/content/site.ts` holds the 18
  chapters, six per act: Act I · The Lineage & The Horse (01–06), Act II · The Cadet & The Arena (07–12), Act III · The Citadel
  & Command (13–18). Pages merged into a chapter (e.g. the three painted legends in 05 Icons of Valour) are in `subpages` and
  take its number; `chapters`, `chapterOf`, `chapterLabel` and `chapterFor` derive from both. The header trigger reads
  **CHAPTERS** (never REELS). Footer channels: contact@, parents@, partners@. No "Mokila".
- **One source of truth for every menu.** The primary bar, any dropdown or mega-menu (Academy, Cadets, Training, Programs,
  Heritage…), the Chapters drawer (the site directory: "Reels" until 28 Nov 2026, briefly "Index", "Chapters" since 29 Nov) and the footer all build from `lib/content/site.ts`. A page's title is the same everywhere.
  Numbers appear only where the film order is shown (the Chapters drawer, the footer, chapter marks and end cards) and are always
  the page's `reels[].n` / `tools[].n`. The subject menus (mega menus and phone groups) list titles only, since grouping by
  subject makes reel numbers jump (owner, 15 Nov 2026). No menu numbers its own group 01, 02, 03 or retitles a page.
- **Change pages in one place.** Adding, renaming, moving or removing a page means editing `site.ts` only; then open every
  menu (bar, each dropdown, Chapters drawer, footer) at 1366, 1440 and 390 px and check the page appears once, with the same title in each
  (and the same number wherever numbers show). `tests/site-nav.test.mjs` fails if chapter numbers repeat or skip, or an act does not hold exactly six.

## Code conventions

- Server Components by default; `"use client"` only for state, effects or motion. Never import non-component values from a `"use client"` file into a Server Component; shared data lives in `lib/content/`.
- Page sections live in `components/sections/<page>/`; shared primitives in `components/{film,site,motion,brand}`; forms use `components/sections/shared/LeadForm.tsx` + `app/actions.ts`.
- Content (copy, data) lives in `lib/content/`, not inside components.
- Don't add dependencies without asking. Secrets only in `.env.local`.
- Don't `git push`. Commit locally on a branch per session.

## Definition of done

1. `npm run lint`, `npm run typecheck` and `npm run build` all pass.
2. Every touched route screenshotted at 390 px and 1440 px (Playwright) and reviewed.
3. Reduced motion checked. 4. Keyboard focus visible on every interactive element. 5. `PROGRESS.md` updated.
