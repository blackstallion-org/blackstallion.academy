# Checklist · Act II completion directive: Ch 11 The Guardian (/parents), Ch 12 The Hall of Valour (/cadets), STPCI council link (29 Nov 2026)

Sources:
- "Unified Act II Directive: Chapter 11 (The Guardian) & Chapter 12 (The Hall of Valour)" (Saef Ullah Khan, for Raj).
- "KGN Xerox Job Sheet 02: Sovereign Cadet Passport & 48 Inserts" (the print-production passport).

Owner decisions in session:
- The uniform photo becomes the same cadet without a horse until the clean-ear file is supplied.
- A dedicated council page is built at /stpci.

`[x]` done · `[~]` done as adjusted (reason given) · `[ ]` owner item.

## Part 01 · /parents
- [x] Hero kept ("THE GUARDIAN / Sees every stride."). The anchor line is added verbatim under the opening lead.
- [~] "Guardian portal →" now opens /app, the Sovereign App, in this chapter. It used to link to /parents itself.
- [~] **Five windows tied to scroll position** (`GuardianWindows.tsx`).
  - The old reel was a timed loop that played by itself. It is now a pinned scene, one screen of scroll per window.
  - Opacity, scale and the rail bar are read straight from the scroll, using transform and opacity only.
  - Forward and backward give identical states, checked at 8 positions. Nothing traps the scroll.
  - Reduced motion: the windows are stacked.
- [x] Scene 04 shows the render of the Sovereign Cadet Passport (`passportCover`), cropped clear of the generator's mark. Its caption now ends "verified by ex-cavalry instructors and academy standards."
- [x] **Morning cards:** no SAMPLE label.
  - The times are 00:14 / 00:28 / 00:42 / 00:58, with "Tack up first.".
  - The caption is "Morning and late-afternoon batches scheduled by campus and age group."
  - The shared curtain gained hysteresis and reverses a running transition instead of snapping it.
- [x] Five steps and the fee receipt are kept. The receipt adds "School-hosted group discounts apply only under formal school partnership agreements."
- [x] **Standing orders.**
  - Q08 now reads "Yes, with 30 days' written notice prior to the next billing cycle, subject to enrolment terms." The site keeps the spelling "enrolment".
  - Q09 and Q10 are added verbatim.
- [x] **Application form.**
  - Step 02: Preferred Campus, Child's School, Prior Riding Experience.
  - Step 03: Preferred Batch Timing plus the confirmation summary, which follows the choices made on that step.
  - Email or phone is checked on Step 01.
  - The step heading scrolls into view when the step changes.
  - The Begin button has `aria-expanded`.
  - The "Received" confirmation screen is unchanged.
- [x] The separate "Enrol a cadet." banner is removed. Its "Find your campus" link now sits in the portal intro.

## Part 02 · /cadets
- [~] **Contrast.**
  - The four cadet cards and the uniform collection used a fixed ink colour, so they vanished in **dark** mode. They now use the theme's role tokens.
  - Labels on photos sit on dark gradients in the photo scope.
  - An automated WCAG audit (/cadets, /parents, /stpci, in light and dark) finds 0 text below 4.5:1 (3:1 for large text).
- [~] **The uniform photo** beside 01 Bandhgala Tunic / 02 Breeches is now the same cadet standing alone (`navy-standing.webp`).
  - [ ] The clean-ear version the directive mentions is not in the repo. The owner can supply it.
  - [x] The /cadets title card uses the same portrait with the ears corrected to the Marwari lyre curve (30 Nov 2026, a Gemini edit
    that changes only the ears: `ceremonial-reference-lyre.webp`). The clean-ear uniform photo above is still the owner's to supply.
- [x] **The passport keeps its scroll-driven opening and follows the print layout.**
  - Cover: SOVEREIGN CADET PASSPORT, the crest, "DOMINUS SUI, DOMINUS EQUI │ Master of Oneself, Master of the Horse", B S A H, Participant cadet record.
  - Identity page: blank fields — photo box, Cadet ID BSAH-2026-___, name, grade & section, blood group, partner school, assigned stallion, microchip, issue / valid-until dates, and the authorised-signatory stamp box.
  - Seals page: rank seals Squire · Outrider · Cavalier · Sovereign, Logged Arena Hours, Instructor sign-off stamp, and the Cadet Verification QR.
  - "Sample record" is gone.
- [x] **A Cadet's Day** now runs in six stages with no clock times. The PDF ran the descriptions of stages 03–06 together under stage 02; they are split here, in order.
- [x] **"Ten seconds"**: the gold skeleton overlay is removed from every reel. The turntable, the pathway and the Creed are kept.
- [x] The signature closing line is added verbatim above "Confidence begins with a quiet hello.".
- [x] **STPCI.**
  - The footer seal and the "The council" label are one link to /stpci.
  - On /cadets, the pathway carries a council badge, its "STPCI & EFI championships" item links to /stpci, and so does "National STPCI qualifier".
- [~] **/stpci "The Council"** is new, filed under Chapter 16 · The Circuit (still 18 chapters).
  - The medal turns continuously.
  - It covers what the council does and the federation pathway (school arena → STPCI circuit → EFI).
  - The copy only restates what the site already says.

## Print job sheet (flagged, not changed on the website)
- [ ] The job sheet's ranks (Cadet Squire / Cadet Rider / Cadet Knight / Sovereign Lancer) and its 13-row matrix differ from the site (Squire / Outrider / Cavalier / Sovereign Cadet, 15 pillars). Correct the printer file before printing.
- [ ] Confirm the job sheet's figures before print: "Spine AI ≥80%", "AI posture highlight clip" and the "1:10 daily load cap".
- [x] The cards print "blackstallion.academy/passport". That address now redirects to /sovereign, the signed-in cadet dashboard; it used to return 404.

## Verification
- [x] lint: 0 errors, and no new warnings; three old ones are fixed.
- [x] typecheck, build.
- [x] 406 unit tests (with main merged), including the new `tests/act2.test.mjs` and `tests/contrast-tokens.test.mjs`.
- [x] e2e: 25/25, including the parents form Step 01 → 02 → 03 and the /stpci footer link.
- [x] WCAG contrast audit in both themes.
- [x] Before and after screenshots at 1440 and 390, in light and dark, in `docs/screenshots/2026-11-29-act2/`.

## Review before merge (29 Nov 2026, PR #31)
- [x] Independent coverage audit: every line of the Act II directive and the job sheet is done, adjusted (reason above) or flagged
  for the owner above.
- [x] The five windows: one caption at a time, and the picture is never thinned. Short phones (under 700 px tall) hide the label and
  keep the picture visible (`after-light-parents-windows-375x550.webp`).
- [x] The passport's verification QR opens /verify and prints no sample code. Its print copy lives in `passportPrint`
  (`lib/content/academy.ts`).
- [x] The morning-card times are minutes from arrival at the stable, covering tack-up before and grooming after the
  45-minute mounted session.
- [x] The /anatomy `#study` anchor that the Monument chapter links to is restored.
- [x] Link map regenerated (`docs/LINK_MAP.md`): 64 pages crawled (with main merged), 0 broken links, 0 missing anchors.
- [x] WCAG contrast audit with oklab colours resolved: 0 failures on all 47 sitemap pages, in light and dark (/parents, /cadets
  and /stpci included).
