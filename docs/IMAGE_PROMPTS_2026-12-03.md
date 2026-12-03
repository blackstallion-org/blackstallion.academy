# Image prompts for Gemini, 3 Dec 2026

From the owner's 3 Dec review: the four rank pins "look like toys" (removed from the site until the real medals exist), and the
/why "Nothing to scroll" horse should be a more professional picture. Generate each in Gemini (the app, or
`node scripts/gemini-image.mjs --only <job id>`, which attaches the reference automatically), save at the **target file**, and tell
Claude it has landed; the slot is then switched on in one commit. Until then: the rank cards show no picture, and /why keeps its
current photograph.

Save as WebP (quality about 82) at the stated aspect. **Do not add the house-style line** to these: they are product and studio
photographs, not film stills.

**Check every medal before sending:** the ring reads SOVEREIGN CADET, the centre has the rearing horse and BSAH, the ribbon shows the
rank name spelled exactly, nothing else in frame, metal looks cast and hand-finished (not shiny plastic or a game icon).

## 1 to 4 · The four rank medals (home page §5 and /curriculum rank panel)

**Attach as the reference in the Gemini app:** `public/images/cadet-uniform-pin.webp` (the real pin on a navy blazer). Aspect **1:1**
(1600 x 1600). Targets in `public/images/ranks/`. The prompt is the same for all four; only the last paragraph changes (shown per rank).

Shared opening (the script and the app both use it):

> Macro product photograph of a real cast-metal school rank badge pinned to the lapel of a navy wool blazer, photographed like a premium uniform-supplier catalogue: shallow depth of field, a soft out-of-focus school courtyard behind, gentle daylight from the upper left, every thread of the navy wool and every fine line of the metal sharp. The badge is exactly the design of the attached reference pin: a round cap-badge with a raised rim, the words SOVEREIGN CADET in raised capitals around the top of the ring, a rearing Marwari stallion in relief in the centre, BSAH below it, and a curved ribbon banner at the bottom carrying the rank name in raised capitals. Real die-struck metal with a slightly worn, hand-finished edge, small and understated, never glossy plastic, never a cartoon, never a game icon. Spell every word exactly as given.

Then add, per rank:

| # | Job id | Target file | Last paragraph |
| --- | --- | --- | --- |
| I | `rank-medal-squire` | `public/images/ranks/medal-squire.webp` | This badge is rank I: the metal is aged bronze with a warm copper-brown patina; the ribbon banner reads SQUIRE. Frame the badge centred and filling about half the picture, the lapel running diagonally behind it. Nothing else in frame, no hand, no face. |
| II | `rank-medal-outrider` | `public/images/ranks/medal-outrider.webp` | This badge is rank II: the metal is brushed sterling silver with a cool grey patina; the ribbon banner reads OUTRIDER. Frame the badge centred and filling about half the picture, the lapel running diagonally behind it. Nothing else in frame, no hand, no face. |
| III | `rank-medal-cavalier` | `public/images/ranks/medal-cavalier.webp` | This badge is rank III: the metal is polished yellow gold with a soft satin finish; the ribbon banner reads CAVALIER. Frame the badge centred and filling about half the picture, the lapel running diagonally behind it. Nothing else in frame, no hand, no face. |
| IV | `rank-medal-sovereign` | `public/images/ranks/medal-sovereign.webp` | This badge is rank IV: the metal is antique brass, as in the reference pin; the ribbon banner reads SOVEREIGN CADET. Frame the badge centred and filling about half the picture, the lapel running diagonally behind it. Nothing else in frame, no hand, no face. |

## 5 · /why "Nothing to scroll": the horse (Plate I)

Where it is: `components/sections/why/HorsePlate.tsx` (it shows `kalaPortrait`, a shared black-and-white photograph that /journal also
uses for lore Part I, Kaal). It now has its own slot, so changing it never touches /journal.

- **Reference to attach:** `public/media/lore-kala.png` (for the horse's character: black Marwari, white star, lyre ears)
- **Target file:** `public/images/why/horse-plate.webp`, aspect **4:5** (1440 x 1800)
- **Job id:** `why-horse-plate`

> Editorial studio portrait of a black Marwari stallion for a premium equestrian magazine: three-quarter view of the head, neck and shoulder, the lyre-shaped ears curving inward at the tips until they nearly touch, a small white star on the forehead, calm attentive dark eye looking just past the camera, a plain black rope halter. Real coat texture: every hair of the mane and the blue-black sheen of the neck in sharp focus, natural muscle and vein detail, no retouching gloss. Soft large-window studio light from the upper left, a clean seamless warm-ivory background, a faint soft shadow, generous empty space above the ears. Shot on an 85mm lens at f/4, documentary and dignified, not stylised. No text, no logos, no watermark.

**Check before sending:** ears curve inward and nearly touch (never straight or hooked), no text, clean ivory ground (the page is
ivory), the head sits in the lower two thirds so the top stays empty.
