# Checklist · 3-Act Chapters Directive + Act I & Traditional Lore Directive (29 Nov 2026)

Source PDFs: "3-Act Navigation & Chapters Drawer Architecture Directive" and "Act I Fixes & Traditional Lore Expansion
Directive" (Saef Ullah Khan, for Raj). These supersede the 28 Nov "Index" arrangement. `[x]` = done and verified (ticked at the end of the session).

## Navigation (single source: `lib/content/site.ts`)
- [x] Trigger button and drawer read **CHAPTERS** (button, aria labels, drawer heading, watermark).
- [x] Three acts, **exactly 6 chapters each, 18 in all**, no duplicates:
  - I · The Lineage & The Horse: 01 The Marwari (`/legend`) · 02 The Instrument (`/anatomy`) · 03 The 3D Monument
    (`/statue`, 3D MODEL) · 04 The Traditional Lore (`/journal`, also `/traditional-lore`) · 05 Icons of Valour
    (`/icons-of-valour`, new hub) · 06 Horses of India & The World (`/horses-of-india-and-the-world`, new hub)
  - II · The Cadet & The Arena: 07 Crisis & Cure (`/why`) · 08 The Matrix (`/curriculum`) · 09 Motion Lab
    (`/motion-lab`, 3D POSE) · 10 The Shield (`/safety`) · 11 The Guardian (`/parents`) · 12 The Hall of Valour (`/cadets`)
  - III · The Citadel & Command: 13 The Citadel (`/schools`) · 14 The Studbook (`/fleet`) · 15 The Director (`/director`)
    · 16 The Circuit (`/tournaments`) · 17 The Sovereign Ledger (`/sovereign-ledger`, new, BOARD BRIEF) · 18 The Gate &
    Command (`/contact`)
- [x] Merged pages keep all content as sub-pages of their chapter (their marks show the parent chapter number):
  Pratap & Chetak, Rani Lakshmibai, Alexander & Bucephalus → 05; Horses of India, Horses of the World → 06; Marwar
  heritage → 01; What the Saddle Does (`/science`) → 08; The Command (`/command`) and The Seal (`/verify`) → 18.
- [x] Drawer sub-header keeps [ ▷ INTRO FILM ] and [ ABOUT THE ACADEMY ]; drawer foot shows parents@, partners@,
  contact@, [ STAFF SIGN-IN ], [ ENROL A CADET → ] above the watermark.
- [x] Drawer fits 1366–1536 px with no clipping: tighter gutter, `gap` 28 px, titles `clamp(1.05rem, 1.35vw, 1.35rem)`.
- [x] Identical pill badges: 3D MODEL (03), 3D POSE (09), BOARD BRIEF (17).
- [x] Footer shows the same 18 chapters in three acts (no 24-item directory). Header, drawer and footer are global.
- [x] No mention of Mokila anywhere on the site (Hyderabad registered headquarters only).

## Chapter content
- [x] 01 The Marwari: the Desert Journey film is self-hosted on `/legend` (no YouTube), studio poster, custom gold controls.
- [x] 03: the 7-point stallion study (adds Fetlock & Hoof) is linked from the Monument; `/anatomy` shows all seven points.
- [x] 08 The Matrix: the 4-rank syllabus and the 15-pillar scorecard (`/curriculum`).
- [x] 12 The Hall of Valour: intra-school mounted meets, varsity colours, STPCI/EFI pathway section.
- [x] The Sovereign App (`/app`, from PR #29) is a sub-page of 11 The Guardian, so there are still exactly 18 chapters.
- [x] 13 The Citadel: turnkey architecture, 6 stalls scalable to 12–16, tack/feed rooms, Five Doors gallery (moved from /fleet).
- [x] 14 The Studbook: 21-stallion registry, school-master profiles, daily workload caps and vet standards.
- [x] 15 The Director: retired Indian Army Cavalry / RVC instructional leadership.
- [x] 16 The Circuit: metropolitan hubs, Inaugural Assembly Showcases, Summer Leadership Bootcamps.
- [x] 17 The Sovereign Ledger: roll of honour + partnership brief. Superseded in part (29 Nov 2026, owner's choice when merging
  PR #29, the founder's launch directive): the 25%/30% figures, the school vs BSAH obligations and the yield calculator are shown
  only inside the gated School Board & Partnership Brief (`/schools/access`); chapter 17 links to it.
- [x] 18 The Gate & Command: enrolment gateway, partnership desk, Q&A Command Terminal on one page.

## Act I fixes (`/legend`, `/journal`)
- [x] Fix 1: YouTube embed removed; self-hosted MP4 with studio poster and obsidian-and-gold play/pause/sound controls.
- [x] Fix 2: "The tips touch." plate framed so the whole head and both ear tips show.
- [x] Fix 3: no raw Wikipedia/academic citation tags in narrative cards (verified: none in this codebase).
- [x] Fix 4: mode pills read HISTORICAL TIMELINE and ILLUSTRATED CHRONICLE; the act rail never overlaps cards at 1366–1536.
- [x] Fix 5: the lore tab bar always sits below the site header with a solid ground (no overlap on scroll).
- [x] Fix 6: global 18-chapter header, drawer and footer on every page.
- [x] Opening manifesto "The Unwritten Scripture of the Stable" above the lore tabs.
- [x] Lore pillars V–VIII: Devman & Panchkalyan · The Loyalty Vow · The Revaal Gait · Neza Bazi (bards / today), tab bar
  updated; the earlier academy lore (ear curls, trust and release, arena stillness, Shalihotra) kept below as "From the saddle".

## Verification
- [x] lint (0 errors), typecheck, unit tests, build, e2e smoke.
- [x] Drawer screenshotted at 1366, 1440, 1536 and 390; every touched route at 1440 and 390; header checked at 1200–1536 px (no collisions); film decodes frames; lore bar sits under the header.
