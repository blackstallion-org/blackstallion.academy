# Checklist · The Desert Ancestry: Arabian bloodline and Marwar (founder's directive, 30 Nov 2026)

**Owner decisions:**
- **Framed as tradition.** The headline, eyebrow, subtitle, Arabian paragraph, pillars, quote and scene captions are verbatim. The
  union is told "as Marwar's horsemen tell it", the trade route is sourced to the Ain-i-Akbari, and the debate is stated.
- **Interim art.** Existing painted and studio stills, plus a map drawn in code, until image credits exist.

`[x]` done · `[~]` done as adjusted · `[ ]` waiting.

## Part 01 · Narrative
- [x] **Placed on Chapter 01 /legend:** after the origins timeline, before the painted journey (`#desert-ancestry`).
- [x] **Mirrored on /about:** directly after "The Thar — Born of the desert". It carries the eyebrow, headline, subtitle, quote,
  pillars and a link to /legend.
- [x] Verbatim: the eyebrow "The Desert Ancestry · From the Arabian Sands to Marwar".
- [x] Verbatim: the headline "Before the crest of Marwar, there was the wind of Arabia." (two-voice).
- [x] Verbatim: the subtitle and paragraph 1.
- [x] Verbatim: the quote and the BSAH line.
- [~] **Paragraphs 2 and 3, reframed as tradition:**
  - "the Ain-i-Akbari lists horses from Arabia beside India's own";
  - "As Marwar's horsemen tell it…";
  - "Breed historians still debate how much Arabian blood the Marwari carries."
  - This keeps the section consistent with /legend's three accounts of the origin and PRELAUNCH-FACT-CHECK #1.
- [x] **Claims ledger:** Blueprint Part 9 gains the row "Arabian ancestry: tradition and trade only".

## Part 02 · Four pillars
- [x] Desert Stamina & Breath, Courage & Loyalty, Refinement & Carriage, and Dense Bone & Sure Footing. Each has the Arabian
  foundation and the Marwari expression, verbatim, as a three-column ledger that stacks on phones.

## Part 03 · Five-scene film
- [x] The film runs on the shared scroll curtain with a crossfade and a slow drift. Under reduced motion the frames stack. Every
  frame is also text for screen readers.
- [x] The captions are verbatim.
- [x] **Scene 02 is a parchment map drawn in code**, so it has no garbled AI text:
  - crisp serif labels: Arabia, Arabian Sea, Sindh, Gujarat, Thar, Marwar;
  - dhow lanes draw on scroll, then the caravan routes;
  - no borders, and the routes are marked indicative.
- [~] **Scenes 01, 03, 04 and 05 use interim art,** each labelled "Illustration":

  | Scene | Interim image |
  | --- | --- |
  | 01 | a stallion on a dune at dusk |
  | 03 | a Rathore horseman before Mehrangarh |
  | 04 | the painted Marwar cavalry column |
  | 05 | a cadet with an open hand beside a black Marwari (painting) |

- [ ] **The founder's keyframes:** scene 01 verbatim, and 03–05 in the same style, are in `docs/reference/generation/ANCESTRY.md`.
  They wait on Higgsfield credits.
- [x] **Art rules:**
  - no genetic percentages, no Mokila, no Haldighati outcome;
  - the shipwreck is never presented as an origin;
  - all enforced by `tests/desert-ancestry.test.mjs`.

## Verification
- [x] **Unit tests:** `tests/desert-ancestry.test.mjs`.
- [x] **e2e:** `/legend` shows the section, the debate line and the map; `/about` shows the tribute.
- [x] Screenshots at 1440 and 390 px are in `docs/screenshots/2026-11-30-ancestry-passport/`.
