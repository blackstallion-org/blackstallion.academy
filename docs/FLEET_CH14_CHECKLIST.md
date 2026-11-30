# Checklist · Chapter 14 · The Studbook (/fleet): founder's master directive (29 Nov 2026)

> **30 Nov 2026:** two sessions implemented this directive. The version on the site is the one merged to main in PR #32. PR #35's
> duplicate was dropped when main was merged in, so the file names below may differ from main's. `tests/fleet-ch14.test.mjs`
> checks main's implementation against every line of the directive, and PR #35 keeps the portrait batch
> (`docs/reference/generation/`). In main's version the microchip column reads "Registered" and the six stallions without a portrait
> show a named plate.

Source: "Chapter 14: The Studbook (/fleet) — Master Technical & Editorial Directive" (Saef Ullah Khan, for Raj).
Scope: 7 Marwari + 5 Kathiawari.

Owner decisions in session:
- **Microchips:** every stallion reads "Microchipped · ISO 11784". No invented numbers are published; add a real `chip` to a stallion in
  `lib/content/fleet.ts` when the record exists.
- **Portraits:** both image services were out of credits (Higgsfield 0.25, Lupa 0). Until the twelve unified portraits are generated,
  a stallion whose coat matches an existing studbook still uses it, and the other six show their coat as a swatch.

`[x]` done · `[~]` done as adjusted (reason given) · `[ ]` waiting (reason given).

## Part 01 · Section by section
1. **Hero and the Cavalry / Village / Field switcher**
   - [x] Kept: "Twenty-one stallions. Every one has a name.", the three worlds, and the Sovereign Marwari visual study.
2. **Portraits**
   - [x] Cards I Tassels of red, II Night and day, III Turquoise and VII On green are removed from "Portraits of the breed".
   - [ ] **Twelve unified portraits (7 Marwari + 5 Kathiawari) from real references.** Waiting on Higgsfield credits.
     - Everything is prepared in `docs/reference/generation/PORTRAITS.md` and `portrait-batch.json`:
       - the owner's two prompt templates, verbatim, per horse;
       - one fixed neutral backdrop sentence, so the twelve match;
       - one Wikimedia Commons reference per horse, with its licence;
       - the install steps.
   - [~] **Interim portraits.**
     - Six studbook stills: Kesar, Arbudh, Zilzal, Shoorveer, Gajraj, Ranbanka.
     - Six coat swatches: Dhananjay, Pratap, Suryavanshi, Vajra, Abhimanyu, Yuvraj.
   - [ ] **Owner to decide:** cards IV The long blaze, V Piebald and VI In white are also on carpets. The directive lists only I, II, III
     and VII, so they stay until the twelve portraits can replace the gallery.
3. **Registry**
   - [x] **SAMPLE lines removed:**
     - "15 more stallions in the registry · records shown are samples";
     - "Sample profile" under Light the stallion, along with the sample note;
     - "A sample day from the duty log".
   - [x] **The drawer:** its "Pedigree (sample)", age, height and specialty are gone. It now shows the description, breed, coat, hub,
     status and microchip standard.
   - [x] The 7 Marwari and 5 Kathiawari are grouped under the All / Marwari / Kathiawari tabs, with counts. Each row shows the portrait
     (or swatch), name, title, breed and coat, and microchip.
   - [x] The closing line sits under the table, verbatim: "More in the registered registry — you will see them in your school arena
     soon."
   - [x] **Spotlight reel.**
     - The eyebrow is now "The Stallion Registry · Marwari & Kathiawari Lineage". It was "Studbook Visualizer · 21 Registered Fleet
       Stallions".
     - The slides come from the roster.
     - The title sits low at the edge, smaller, on a side gradient, clear of the horse's face and eyes (new `titleSafe` on
       `CinematicStoryReel`).
4. **Foundation lines**
   - [x] "Foundation lines & temperament. One standard." replaces "Eight bloodlines. One ledger."
   - [x] The index lists the twelve, with name, title, breed and coat.
5. **The four frames**
   - [x] I Stillness, II The eye and IV One breath are kept.
   - [x] Frame III "A touch on velvet." no longer shows the floating 3D head-and-arm composite; the grounded still of a hand resting on
     the muzzle shows instead.
   - [ ] The gloved-hand close-up the directive asks for is request 13 in the batch, waiting on credits.
6. **App bridge**
   - [x] "The Sovereign Stable Log — Connected to the BSAH Parent & Cadet App" and its paragraph sit directly above "On camera, all
     night.", verbatim.
7. **Stable log**
   - [x] Hydration moved from 14:00 to 16:30, after the tack check.
   - [~] The vet round was 09:00 on the site. It is now 07:00, to match the morning entries the directive lists.
   - [x] The made-up "Tofan front-left stone bruise" entry is replaced with "Logged".

## Part 02 · Roster
- [x] All twelve are in `lib/content/fleet.ts`, verbatim: name, title, breed and coat, and the studbook description.
- [x] **Retired names:** Chetak IX, Veer, Tofan, Bahadur and Kala Bhairav, with their invented pedigrees.
- [x] **Updated wherever the roster appears:**
  - the four-frame curtain, the lantern scene and the stall-cam labels;
  - the hub pages, which show a swatch where there is no portrait.
- [x] The 21-stallion fleet identity at the top stays (`FLEET_TOTAL`).

## Verification
- [x] lint (0 errors), typecheck, build.
- [x] **417 unit tests**, including the new `tests/fleet-ch14.test.mjs`, which checks:
  - the roster, verbatim;
  - no chip numbers and no SAMPLE text;
  - the closing line, the app bridge and the log times;
  - the renames, the removed cards and frame III.
- [x] WCAG contrast audit on /fleet and both hub pages, in light and dark: 0 failures.
- [x] Link map: 64 pages crawled, 0 broken links, 0 missing anchors. The new `/fleet#registry` anchor resolves.
- [x] Screenshots at 1440 and 390 px in `docs/screenshots/2026-11-29-ch14/`:
  - the registry under All and Kathiawari, and its closing line;
  - the drawer with a swatch;
  - the spotlight title clear of the face;
  - foundation lines, the app bridge, the log and the portraits gallery;
  - frame III, the lantern tabs and the hub stallions.
