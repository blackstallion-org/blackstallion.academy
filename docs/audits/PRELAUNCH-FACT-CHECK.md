# BSAH pre-launch fact check

Audit date: 4 November 2026 (all "accessed" dates below). Scope: `lib/content/*`, section components, route metadata. Method: read the content, fetched the sources named below, compared claim to source, made minimal text edits. No design, layout, model, database or auth change.

**Source quality note.** Most sources fetched were Wikipedia (a tertiary source), the ITPF rulebook (primary for tent pegging), the AHA handout, Physiopedia and a WSU press release (via ScienceDaily). No peer-reviewed veterinary anatomy textbook or journal paper could be opened in this session (the PMC article returned a CAPTCHA). Anatomy and veterinary rows are therefore marked **HUMAN EXPERT REVIEW REQUIRED** where a textbook check is still owed. Nothing here claims external verification that was not done.

Status key: FIXED (text corrected) · VERIFIED (matches a fetched source) · QUALIFIED (already hedged correctly) · UNVERIFIED · OWNER (needs evidence from BSAH) · EXPERT (human expert review required).
Severity: C critical, H high, M medium, L low.

## Sources (all accessed 2026-11-04)

- S1 Wikipedia, Marwari horse: https://en.wikipedia.org/wiki/Marwari_horse
- S2 Oklahoma State Univ., Marwari horses: https://breeds.okstate.edu/horses/marwari-horses.html
- S3 Friends of Marwari (UK): https://www.friendsofmarwari.org.uk/breed
- S4 ITPF Tent Pegging Rules effective 1 Jan 2019 (Asian Equestrian Federation copy): https://asianef.org/wp-content/uploads/2026/02/TENT-PEGGING-RULES.pdf
- S5 ITPF rules 2014 (Muscat): https://ustpf.org/wp-content/uploads/2023/07/last-revision-itpf-tent-pegging-rules-oman-nov-2014-141.pdf (text partly truncated at fetch; figures from the summary part not relied on)
- S6 Wikipedia, Tent pegging: https://en.wikipedia.org/wiki/Tent_pegging
- S7 American Hippotherapy Association, family handout: https://www.americanhippotherapyassociation.org/assets/docs/AHA-Intro-for-Familes-11-12-18.pdf
- S8 Physiopedia, Hippotherapy: https://physio-pedia.com/Hippotherapy
- S9 ScienceDaily / WSU, 25 Apr 2014: https://www.sciencedaily.com/releases/2014/04/140424170556.htm
- S10 Wikipedia: Chetak https://en.wikipedia.org/wiki/Chetak ; Chetak Smarak https://en.wikipedia.org/wiki/Chetak_Smarak ; Haldighati https://en.wikipedia.org/wiki/Haldighati ; Battle of Haldighati https://en.wikipedia.org/wiki/Battle_of_Haldighati
- S11 Wikipedia: Horse gait https://en.wikipedia.org/wiki/Horse_gait ; Horse anatomy https://en.wikipedia.org/wiki/Horse_anatomy ; Hoof https://en.wikipedia.org/wiki/Hoof ; Stirrup https://en.wikipedia.org/wiki/Stirrup ; Hand (unit) https://en.wikipedia.org/wiki/Hand_(unit)

## Findings

| # | Sev | Page | Claim / element | Current content (before) | Verification result | Source | Correction made | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | H | /legend | Arab shipwreck origin | Shipwreck horses "were bred with indigenous Marwari and Kathiawari mares… hallmarks of the breed" | The tale in the Ain-i-Akbari is tied to the horses of Kutch; S1 says the Marwari "shows little Arab influence" unlike the Kathiawari. Presenting it as a Marwari origin overstated it. | S1 | Rewritten as a Kutch/Gujarat legend, explicitly not the Marwari's origin | FIXED |
| 2 | H | /legend (lore, Kala) | Cavalry vow | "in cavalry history, a Marwari left the battlefield in three ways" | The three-ways saying is a belief, not a documented cavalry record (the site itself says "a belief, not a record" on the home bronze section) | internal consistency; S10 (no period source) | "in Marwar tradition, a Marwari leaves the battlefield in three ways" | FIXED |
| 3 | M | /legend (lore, Nukra) | "albino-patterned" white horses | "Pure white and albino-patterned horses (Nukra)" | White Marwaris are not described as albino in any fetched source; "albino" is a wrong genetic term for a white horse | S1 | "Pure white horses (Nukra)" | FIXED |
| 4 | H | /fleet "colour registry" | "Official Marwari studbook colour registry" listing Nukra (pure white) | Label "Official Marwari studbook"; Nukra "Pure ceremonial white" | S1: "White horses cannot be registered." The journal page already says so, so the site contradicted itself. Names Bhanwar/Kumat/Kagra/Ablak/Kala were not found in S1–S3. | S1 | Label now "Traditional colour names"; Nukra line states white cannot be registered; "white blaze" removed from Kala (not sourced) | FIXED (names themselves UNVERIFIED, EXPERT) |
| 5 | M | /anatomy (breed standard) | Colours | "All colours; bay most common, grey most prized" | S1: grey auspicious and most valuable; white not registrable. "Bay most common" not found | S1 | "Most colours except white (white horses cannot be registered); grey is the most prized" | FIXED |
| 6 | M | /anatomy (breed standard) | Height | "Stallions average about 150 cm (14.3 hands)" | S1 gives 150 cm; S2 gives 155 cm (145–169 stallions); S3 gives 15–16 hh. Sources conflict. 150 cm = 14.3 hh arithmetic is right (S11 Hand) | S1, S2, S3, S11 | "about 145–165 cm (roughly 14.1–16 hands); published averages vary" | FIXED |
| 7 | M | many | "500 kg" / "half a tonne" stallion | "Five hundred kilograms that read you first", "ten grams against half a tonne", "500 kg Marwari stallion" | S1 gives average male 365 kg; S11 gives 360–540 kg for an average horse. 500 kg overstates a typical Marwari. | S1, S11 | "several hundred kilograms" in 15 places (home, site, why, anatomy, journal, curriculum, science, academy, statue) | FIXED |
| 8 | H | /anatomy scale graphic | "10 g levels 500 kg" | SVG balance labelled 10 g / 500 kg | No source for a 10 g rein tension (the claims ledger itself says "no gram tensions"). A rein does not "balance" half a tonne. | claims ledger, docs/BLUEPRINT.md Part 9 | Graphic labels and headline now "light touch against a heavy horse"; no numbers. "Ten Grams" remains as a hotspot title and article title (see #40) | FIXED (title remains, OWNER) |
| 9 | M | /anatomy hotspot Ears | "audible to the horse" | "Your breathing and tension are audible to the horse" | Horses can sense rider tension; "audible" is an overstatement and not sourced | none found | "felt by the horse" | FIXED (EXPERT) |
| 10 | M | /anatomy hotspot Flank | Definition of flank | "The barrel behind the ribs, where the rider's lower leg rests" | The rider's leg lies on the barrel just behind the girth; the flank is the area behind the ribs toward the stifle. Both are involved. | standard equine terms; not source-fetched | Text now names the barrel behind the girth and the flank behind it | FIXED (EXPERT) |
| 11 | H | /tournaments, /curriculum | Peg size | peg "about 6 cm" (tournaments) and "four-inch peg" (curriculum pillar 10) | Inconsistent (4 in ≈ 10 cm). ITPF 2019 Art. 145: peg 30 cm long, 2.5 cm thick, width 6 / 4 / 2.5 cm by stage | S4 | Both now "a few centimetres wide" | FIXED |
| 12 | M | /tournaments, /curriculum | "35 km/h" gallop | "At around 35 km/h", "REEL · 35 KM/H" captions | ITPF gives time allowed (6.4 s over 80 m for individual events), which is about 45 km/h average, not 35. No speed is stated by the rules. | S4 | Speed removed from captions and text | FIXED |
| 13 | M | /tournaments, /curriculum | "100 m lane", "9 ft ash lance" | "100 m lane"; "9-foot ash lance" | ITPF: lance 2.2–2.75 m (up to 9 ft); start-to-finish 80 m (course 120–200 m with run-in). "Ash" not stated anywhere. | S4 | "Lance up to 9 ft", "about 80 m from start to finish line", "ash" removed | FIXED |
| 14 | M | /tournaments (peg run) | Scoring "carry past the line" | "Carry the peg… past the line for full points" | ITPF 2019 Art. 153: 6 points if the peg is carried all the way or falls forward/sideways beyond 10 m (2014 text differs: 10 m cardboard, 15 m wood) | S4, S5 | "well past the peg" (no distance quoted) | FIXED |
| 15 | M | /tournaments | Tent pegging origin | "Riders galloped at an enemy camp and lifted its pegs… bringing the tents down on the sleepers" | S6: ancient, "most authorities" say Indian subcontinent; "few reliable accounts" of the raid tactic | S6 | Qualified: "Tradition says…; reliable accounts are few" | FIXED |
| 16 | H | /equipment | "50-degree desert hoof angle" | "balancing the 50-degree desert hoof angle" | No source for a desert-specific hoof angle; S11 Hoof gives no angle (only parallel hoof-pastern axis) | S11 | Reworded: hoof balance and angle follow the horse's own conformation | FIXED (EXPERT: farrier) |
| 17 | M | /equipment | "Hand-Forged" vs "Drop-forged" | Title "Hand-Forged Horseshoe"; spec "Drop-forged steel" | Self-contradictory (drop forging is machine forging) | internal | "Forged Horseshoe", "Forged steel" | FIXED |
| 18 | M | /equipment | Saddle claim | "Handcrafted Marwari cavalry saddle engineered with high cantle support for lance momentum" | No source for a distinct "Marwari saddle" or lance-momentum design | none | "Cavalry-style saddle with a raised cantle for rider support…" | FIXED (OWNER to confirm real product) |
| 19 | M | /equipment | Stirrup, halter, saddle specs ("12 cm tread", "triple-ply", "cast-iron rings", "fur-lined seat") | as written | These are BSAH product specs; S11 Stirrup gives no modern dimensions | S11 | none | OWNER (must match the real kit) |
| 20 | M | /why (science) | Comparison table | cols "20-min BSAH session" / "40-min court sport" | Contradicts the 45-minute session in the curriculum; the court-sport time is invented | internal | "A BSAH session" / "A court-sport session" | FIXED |
| 21 | M | /why | "Dopamine burnout" | table row | Not a clinical term; unsupported | none | "Scattered attention" | FIXED |
| 22 | H | /story/pratap-chetak | Chetak at Haldighati | "Pratap rode Chetak into that battle" (stated as fact) | S10 (citing Thelen 2006): "Historical sources do not name the horse ridden by Maharana Pratap at the Battle of Haldighati." Name first appears in an 18th-century ballad; Tod (1829) popularised it. | S10 | "Tradition says Pratap rode Chetak…; period sources do not name the horse" | FIXED |
| 23 | L | /story/pratap-chetak | Battle date, place, memorial | 1576, Aravalli, memorial near Haldighati | Battle 18 June 1576 (Badauni: 21 June); Mewar vs Mughal under Man Singh I; Chetak Smarak at Balicha, ASI-declared 2003 | S10 | none needed | VERIFIED |
| 24 | M | /story/pratap-chetak | Leap over a stream | "cleared a stream in one last leap" | Not in S10; labelled "tradition" on the page | S10 | none (already labelled legend) | QUALIFIED |
| 25 | L | /legend | Marwar 1193, "eight centuries", strict breeding | chapter "Marwar, 1193"; "800 years" | S1: Rathores left Kanauj 1193; strict breeding "beginning in the 12th century". | S1 | none | VERIFIED (single source) |
| 26 | L | /legend | 50,000-strong cavalry | "more than fifty thousand" late 16th c. | S1: "late 16th century… over 50,000 strong". Single tertiary source. | S1 | none | VERIFIED (EXPERT: primary source) |
| 27 | L | /legend | Revival milestones (Kelly 1995, IHSI 1999, 2009 registration, cold-branding) | as written | Match S1. FAO 2007 / DAD-IS 2020 "not at risk" match S1 infobox | S1 | none | VERIFIED |
| 28 | L | /legend, /journal | Decline: British, 1930s, 1950s pack animals, Umaid Singh, Gaj Singh II, Pratap Singh lancers WWI | as written | All present in S1 (Pratap Singh link points to Idar) | S1 | none | VERIFIED |
| 29 | M | /legend, /journal | Badgaon / Vangalia anecdote | told as a story from the revival | Not found in S1–S3. Labelled "as told in Marwar". Involves a named real person. | none | none | UNVERIFIED (OWNER: cite source or cut) |
| 30 | M | /legend | Nachni, "Kesar Kalmi, Udal", Arbudh/"general's horse" | ballad names | Not found in S1–S3; labelled ballad/folklore | none | none | UNVERIFIED (EXPERT: folklorist) |
| 31 | L | /legend, /journal | Ears: tips meet; Kathiawari shares them | as written | S1, S2, S3 confirm; S1/S3 name Kathiawari | S1–S3 | none | VERIFIED |
| 32 | M | /anatomy, /legend | Ears "turn through 180°, each on its own" | as written | 180° is stated for the Marwari (S1, S2) and for the horse in general (S11 Horse anatomy: "pinna… up to 180°"). It is not unique to the Marwari. Independent movement is standard but not shown in the fetched pages. | S1, S2, S11 | none (wording says "each one on its own") | VERIFIED (not breed-specific; EXPERT for independence) |
| 33 | L | /journal | Revaal, devman, anusudhal, fetlock whorls, grey prized, blaze + 4 socks lucky | as written | All in S1 | S1 | none | VERIFIED |
| 34 | L | /stride | Walk is four-beat, LH-LF-RH-RF; two or three feet down | as written | S11 Horse gait: exactly this | S11 | none | VERIFIED |
| 35 | L | /anatomy, /why, /stride | "About a hundred" movements a minute at the walk, 3-D, like human gait | as written | S7: "an average of 100 steps/minute"; S8: three-dimensional, mimics human pelvis. S8's own source (Koca & Ataseven 2015, PMC5175116) could not be opened | S7, S8 | none | VERIFIED (secondary; EXPERT for primary) |
| 36 | M | /stride | Authored at 75 strides/min, played at 50 | as written | Internally consistent (two seat cycles per stride at 50 = 100/min). The page states it is illustrative, not mocap. | internal | none | QUALIFIED |
| 37 | M | /why, /anatomy | Pendry cortisol trial | "Pendry, Smith & Roeter, HAIB, 2014; randomised, 12 weeks, grades 5–8; lower stress hormone" | S9 confirms: randomised wait-list, 12 weeks, 90 min/week, grades 5–8, lower cortisol. Programme was equine-facilitated learning (ground handling, care, riding), not riding alone. Only Pendry is named in S9; co-authors, volume and pages not confirmed here. | S9 | none; recommend wording "horse programme (handling, care and riding)" | VERIFIED (author list UNVERIFIED) |
| 38 | M | /why | Heart rate "training zone", low impact vs court sport, bilateral coordination | rated "Emerging" on site | Correctly labelled Emerging / not yet published | claims table | none | QUALIFIED |
| 39 | M | /why, /story | Screen-use claims ("folds a child's spine", "attention shattered by algorithmic stimulation") | rhetorical | Causal statements with no source on the site | none | none | UNVERIFIED (OWNER: soften or cite) |
| 40 | M | /anatomy, /journal | "Ten Grams" title; Veer "answers ten grams of rein" | brand tagline | No source for 10 g; ledger says no gram tensions | ledger | Numbers removed from graphic and legend line; titles kept | OWNER |
| 41 | C | home, footer, /tournaments, /verify, /schools, MOU, command | School Tent Pegging Council of India (STPCI) as governing/sanctioning body, with seal and medal | "Governed by the School Tent Pegging Council of India"; "Sanctioned by…"; "STPCI-sanctioned national competition" | Searched and fetched S4, S5, S6 and general web search. No independent record of this body was found. The ITPF and EFI are the bodies found. The command terminal already says recognition is "being confirmed", which contradicts the unqualified home badge and footer. | S4–S6 | none made (an institutional claim needs the owner's documents) | OWNER, release blocker |
| 42 | H | /cadets, /verify, /schools | "EFI registration", "EFI junior pathway", "EFI/STPCI-verified passport" | as written | EFI is real (S6: held 1985 championships; EFI is a real national federation). BSAH registration with EFI is not shown anywhere. Demo records use "SAMPLE-EFI-0001". | S6 | none | OWNER |
| 43 | H | /safety, /schools, home | "Ex-cavalry instructors… from RVC, 61st Cavalry, NCC" | academy.ts says "Recruited from…" as present fact | command.ts and the India map already say "recruitment sources, not confirmed affiliations… no agreement signed". Safety copy is stronger than that. | internal | none | OWNER |
| 44 | H | MOU draft | "group accident insurance for every active cadet" | clause 3 | Home/safety say insurance terms "are being confirmed". Draft MOU promises it. | internal | none | OWNER (legal) |
| 45 | M | /fleet | Stable log, 21 horses, chips, "vet round" | sample | Marked SAMPLE in source and on page | internal | none | QUALIFIED |
| 46 | M | /anatomy | Hoof: "hard, upright hooves bred to lift clean out of sand"; "Upright shoulder lifts the hoof clean out of soft sand" | breed-trait claims | Not found in S1–S3; presented as breeding purpose | none | none | UNVERIFIED (EXPERT) |
| 47 | L | /anatomy | Fetlock "flexes like a spring" | as written | Standard biomechanics, but S11 Hoof/Horse anatomy do not say it | none fetched | none | EXPERT |
| 48 | L | /safety | Kit notes (certified helmet, snaffle + cavesson, girth, heels down, schooling whip as aid) | as written | Nothing unsafe or wrong found; certified-helmet statement is good practice. No source fetched. | none fetched | none | EXPERT (riding safety review) |
| 49 | M | /equipment | "two fingers slide under the girth", "swinging tail, even stride say the kit is right" | as written | Common saddlery guidance, not source-checked; the fit-check is a safety statement | none fetched | none | EXPERT |
| 50 | L | /legend | "Marwar… 'the land of death'" | "often translated" | Common translation, hedged; not source-checked | none fetched | none | QUALIFIED |

## Not checked

Pages not read line by line: campus, schools and Command pricing/ROI numbers, parents page captions, uploaded video/audio, image alt text beyond the museum plates, admin and registration copy. Financial figures (capex, revenue share, fees) are business claims and out of scope for an equine fact check; they need owner and legal review.

## Custodians of the Line (/heritage/marwari-revival), checked 18 Dec 2026

The chairman's Master Website Update Document (§2) names real people, organisations and dates. Each claim was checked against
public sources. The page was first held back (`lib/content/custodians-status.ts`) while the owner decided. On 18 Dec 2026 Sting
decided to publish it, correcting only what the sources contradict or do not support; everything else is the chairman's copy,
verbatim. The rows below record each decision.

| # | Claim in the brief | Verdict | What the sources say | Sources | Action |
|---|---|---|---|---|---|
| 1 | Thakur Raghuvendra Singh Dundlod is "Bonnie Sir" | Partly | "Bonnie" and "Bonnie Dundlod" are well attested; "Bonnie Sir" was not found anywhere | equus-journeys.com (Shekhawati ride), reliefridersinternational.com/letter_Aug_07.htm | Decided 18 Dec 2026 (Sting): printed as "Bonnie" |
| 2 | Dundlod Safaris since 1985 | Confirmed (family source) | His daughter: he "started Dundlod Horse safaris back in 1985"; an operator says "over thirty years" | facebook.com/mallykasinghdundlod (post 1714150428926988), bookhorseridingholidays.com (Dundlod Safaris) | Keep |
| 3 | Co-founder and Secretary General of IHSI, founded 1999 | Partly | IHSI founded 19 March 1999; he is a listed founder member. Title varies: IHSI's contact page and his X bio say Secretary General; IHSI's committee list says Vice President (Admn), with Devendra Singh Nawalgarh as Secretary General | horseindian.in/profile.htm, horseindian.in/contact_us.htm | Decided 18 Dec 2026 (Sting): "a founder member and office-bearer"; his exact title to be confirmed by the chairman |
| 4 | IHSI's work covers the Marwari, Kathiawari and **Sindhi** lines | Partly | IHSI's breed standards cover Marwari (2003), Kathiawari (2008), Manipuri, Spiti and Zanskari (2009); **Sindhi is not one of its breeds** (the Lakhi Sindhi breeders' society is only an institutional member). Stud book from 1999, endurance from 1996, international fairs: confirmed | horseindian.in/activities.htm, horseindian.in/indianhorse.htm | Decided 18 Dec 2026 (Sting): "Sindhi" replaced by IHSI's listed breeds (Marwari, Kathiawari, Manipuri, Spiti, Zanskari) |
| 5 | Maharaja Gaj Singh II of Jodhpur, patron | Confirmed | Patron of AIMHS; also listed as an IHSI founder member | marwarihorsesociety.com, horseindian.in/profile.htm | Keep |
| 6 | All India Marwari Horse Society (AIMHS), founded 1998, EFI-affiliated | Partly | Name and EFI affiliation confirmed by its own site, which says "founded in the year 1998". A 2022 Times of India article quotes its secretary: "established in 2003". The Marwari stud book is kept by a separate body (Marwari Horse Stud Book Registration Society of India) | marwarihorsesociety.com, timesofindia.indiatimes.com/city/jodhpur (article 94575095) | Decided 18 Dec 2026 (Sting): 1998 kept (the society's own site); the 2003 conflict is flagged here for the chairman |
| 7 | IHSI founding circle: Col. Sarpratap Singh, Sh. Arun Deo Sanger, Sh. **A.H.A.A.** Imam, Francesca Kelly | Partly | Col. Sarpratap Singh (founder member, Vice President Dev & Tech) and Sh. Arun Deo Sanger (founder member) confirmed; IHSI spells the third name **Sh. S.A.H.A.A. Imam**; **Francesca Kelly is not on IHSI's founder list** (IHSI lists her as Honorable Member for Life and Overseas Executive Director; Wikipedia says Kelly and Dundlod led the group that founded IHSI) | horseindian.in/profile.htm, en.wikipedia.org/wiki/Marwari_horse | Decided 18 Dec 2026 (Sting): "S.A.H.A.A. Imam"; Francesca Kelly described as "an early associate of the society" |
| 8 | Parentage verification with the Stud Book Authority of India | Confirmed, with a nuance | DNA parentage testing began with the Stud Book Authority of India's help, through the National Confederation of Indigenous Horse Societies under IHSI's patronage | sbih.in, sbih.in/Organization.php | Keep |

### Changes made to the chairman's copy (18 Dec 2026), for the chairman to approve or reverse

| Brief says | Published page says | Why |
| --- | --- | --- |
| "Bonnie Sir" | "Bonnie" | sources use "Bonnie" / "Bonnie Dundlod"; "Bonnie Sir" not found |
| co-founder and Secretary General of IHSI (founded 1999) | a founder member and office-bearer of IHSI (founded 1999) | IHSI's own pages give both Secretary General and Vice President (Admn); he is a listed founder member |
| Marwari, Kathiawari and Sindhi lines | Marwari, Kathiawari, Manipuri, Spiti and Zanskari breeds | Sindhi is not an IHSI breed; these five are on IHSI's list |
| Sh. A.H.A.A. Imam | Sh. S.A.H.A.A. Imam | IHSI's founder list spells it that way |
| "Figures associated with IHSI's founding … Francesca Kelly" | "Founder members of IHSI … Col. Sarpratap Singh, Sh. Arun Deo Sanger, and Sh. S.A.H.A.A. Imam, together with Francesca Kelly, an early associate of the society" | Kelly is not on IHSI's founder list; Wikipedia credits her with helping to found it; no nationality given |

Unchanged and still flagged: AIMHS "founded in 1998". Its own site says 1998; a 2022 Times of India article quotes its secretary
saying 2003. If the chairman can confirm, keep or drop the year in `lib/content/custodians.ts`. To take the page down at any time, set
`CUSTODIANS_PUBLISHED` to false in `lib/content/custodians-status.ts`.

The existing /legend timeline entries (1995 Marwari Bloodlines, 1999 IHSI; `lib/content/legend.ts` around line 270) match
these sources. Francesca Kelly's nationality is weakly supported either way (the timeline says "British"); naming none is safest.
