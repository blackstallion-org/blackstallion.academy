# Checklist · Chapter 10: The Shield (/safety) directive (29 Nov 2026)

Source: "Chapter 10: The Shield (/safety) — Master Technical & Editorial Directive" (Saef Ullah Khan, for Raj), plus the owner's
note of the same day: pause the ₹10,00,000 / ₹2,00,000 cover figures, use the owner's Cover copy instead, and show no "SAMPLE" or
"being confirmed" tags on /safety. Owner decisions in session: unverified numbers are removed, not relabelled; the saddle-room
plate uses the existing helmet-and-gloves still until a new image can be made (the image services had no credits).

`[x]` done · `[~]` done as amended by the owner · `[ ]` owner item.

## 01 Opening hero & global sync
- [x] Hero photograph, "SAFETY / before speed." and "No lance is lowered until the basics are second nature." kept.
- [x] Eyebrow reads `ACT II · THE CADET & THE ARENA • CHAPTER 10: THE SHIELD` (`ReelMark titled`, built from `site.ts`).
- [x] Anchor line added between the opening line and the 01/02 chips: "Discipline protects the horse first, the cadet second, and
  the reputation of the arena always."
- [x] Header reads CHAPTERS; footer lists 18 chapters in 3 acts; no Mokila (already on main from PR #27; re-checked).

## 02 The three shields
- [~] Cover column: owner's copy, "Cover · Insurance & Safety Framework" with the owner's subcopy. The PDF's ₹10,00,000 plan and the
  4-tier coverage table are **not** published (owner: no unconfirmed rupee limits).
- [x] The placeholder "Accident insurance terms are being confirmed…" is gone.

## 03 Stable care
- [x] The five generated stable stills (including the short-necked saddle image) and the "Generated studies…" caption removed
  (files deleted from `public/images/marwari-editorial/`).
- [x] Replaced by one studio plate beside an interactive five-step checklist (I. The stall at dusk → V. Tacked up): hover, focus or
  click opens each step's pre-ride check; buttons with `aria-expanded`, visible focus; reduced motion fades without travel.
- [ ] The plate shows the helmet-and-gloves studio still for now. A clean saddle-room still-life (no horse) replaces it later:
  change the `FilmImage` key in `components/sections/safety/StableCare.tsx`.

## 04 Orders of the day
- [x] The eight tack-room rules replaced verbatim (01 Certified helmet… to 08 Same-day digital log…); section kept in place.

## 05 Four-plate sequence & doctrine
- [x] The four frames kept (Kit first → Checked by an instructor → A vet's eye → Watched at night), now with a crossfade and a
  scale 1 → 1.02 drift on scroll (opt-in on `CurtainChapters`, /safety only; reduced motion shows the stacked frames, no zoom).
- [ ] "Clean documentary photography" for the four frames needs commissioned photos; the frames are the existing stills.
- [x] Cavalry Shield Doctrine headline and the three pillars match the directive; the box copy follows the new orders.

## 06 The kit
- [x] Seven pieces and the scroll reveal kept. Text changes use transform + opacity with `cubic-bezier(0.22, 1, 0.36, 1)`; reduced
  motion fades only. The seven notes tightened into field-manual lines.

## 07 The numbers
- [~] No SAMPLE tags. 14,800 hours and 0 major injuries are withdrawn (unverified), and ₹10 L cover is paused. The wall shows four
  true protocol figures: 21 stallions vet-checked daily · 45 minutes per supervised session · 6 cadets at most per arena batch ·
  1 ground spotter at every mounted drill. Count-up runs once on viewport entry. Faculty stays directly below.

## Verification
- [x] lint (0 errors), typecheck, 387 unit tests, build, e2e 23/23.
- [x] Before and after screenshots at 1440 and 390 px in `docs/screenshots/2026-11-29-safety/` (hero, eyebrow, shields, stable
  care with a step open, orders, curtain, kit, numbers, reduced-motion curtain). Keyboard: Tab moves step to step and opens it.

## Review before merge (29 Nov 2026, PR #31)
- [x] Independent coverage audit: every line above is done or adjusted on the owner's instruction. The one open item is §05's
  documentary photography for the four frames (owner to supply).
- [x] Reversing the curtain mid-transition now settles it cleanly instead of replaying it backwards.
- [x] The kit's piece name is announced once per change to screen readers.
- [x] WCAG contrast audit, light and dark: 0 failures on /safety and on all 47 sitemap pages. The audit now also reads Tailwind 4's
  oklab() colours; see PROGRESS.md.
