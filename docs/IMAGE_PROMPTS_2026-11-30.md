# Image prompts for Gemini, 30 Nov 2026

These are the new photographs the owner's two directives ask for (Navigation & Cross-Chapter Audit, What the Saddle Does).
Generate each one in Gemini, save it at the **target path** below, and tell Claude which files have landed. Claude then swaps
them into the page in one commit. Until a file lands, the page keeps its current image, so nothing breaks in the meantime.

**How to save:** export or convert to WebP (quality about 82). PNG is fine too; give it the same name with `.png` and Claude
will convert it. Keep the stated aspect ratio; the page crops to it.

**Add this to the end of every prompt (house style):**

> Editorial documentary photograph, natural warm light, real skin and coat texture, authentic 85mm lens, shallow depth of
> field, warm ivory, chestnut and antique-gold tones, no text, no logos, no watermark, no CGI, no artificial glow.

**Cadet line (add to every prompt with a cadet):**

> The cadet is an Indian boy or girl aged 11–15 in the BSAH riding uniform: fitted black riding jacket with brass buttons and
> thin brass piping, white breeches, tall black boots, and a black riding helmet with its chin strap fastened.

---

## A. /science · "Every stride is an engine" (frames I–V)

Riderless horses become cadets working with their horses (directive 2 §01.2, directive 1 Part 02.1).
Target folder: `public/images/marwari-editorial/`

| # | Caption | Target file | Aspect | Prompt |
| --- | --- | --- | --- | --- |
| I | Lift | `science-cadet-01.webp` | 1:1 (1300×1300) | A young cadet in rising trot on a black Marwari horse in a sand arena, the horse's forelegs lifting, golden dust rising, the cadet's back upright and hands quiet on the reins, morning side-light. |
| II | The eye | `science-cadet-02.webp` | 3:4 (1350×1800) | Close portrait of a cadet standing at a black Marwari's head, the horse's dark eye and silver bridle in sharp focus beside the cadet's calm face, the two looking the same way, stable doorway light. |
| III | Extension | `science-cadet-03.webp` | 1:1 (1300×1300) | A cadet in balanced sitting trot on a black Marwari in full extension along the rail of a sand arena, posture tall, heels down, soft contact, a pink sandstone wall behind. |
| IV | Drive | `science-cadet-04.webp` | 1:1 (1300×1300) | A cadet cantering a black Marwari straight toward the camera through drifting arena dust, seat deep and upright, eyes forward, both hands even on the reins. |
| V | Turn | `science-cadet-05.webp` | 1:1 (1300×1300) | A cadet on foot leading a black Marwari through a calm turn on a dusty track before green trees, lead rein loose, the horse's ears turned toward the child: ground care and trust. |

## B. /equipment · hero carousel and palette tiles

Low-resolution and mismatched stills become one cohesive studio set (directive 1 Part 04.5.1).
Target folder: `public/images/equipment/` · aspect 4:3 (1600×1200) · same backdrop for all four.

**Shared set line (add to all four):** Studio still life on a warm parchment-and-leather backdrop, soft north-window light from
the left, a little brass reflection, matching camera height and colour grade across the set.

| Slide / tile | Target file | Prompt |
| --- | --- | --- |
| Slide 1 · Ivory tile | `studio-saddle.webp` | A bespoke brown leather English saddle on a wooden saddle stand, hand-stitched seams, brass D-rings, polished but used. |
| Slide 2 · Chestnut tile | `studio-stirrups.webp` | A pair of polished brass stirrup irons hanging from chestnut leather stirrup leathers, rubber treads, buckles in focus. |
| Slide 3 · Sage tile | `studio-horseshoes.webp` | Three hand-forged steel horseshoes on an anvil-dark wooden board, hammer marks and nail holes visible, one still faintly warm-toned. |
| Slide 4 · Leather tile | `studio-helmet.webp` | A black cadet riding helmet with a fastened chin harness, the certification label area visible but unreadable, resting on folded riding gloves. |

The fifth carousel slide (Sovereign Charger Mount, the fleet portrait) stays as it is.

## C. /equipment · "Tack, read from the horse"

Replaces the villager-looking groom with a uniformed instructor (directive 1 Part 04.5.2). **Owner's exact prompt:**

Target: `public/media/equipment-tack-fit.webp` · aspect 4:3 (1600×1200)

> Editorial documentary photograph inside a sunlit, clean modern equestrian stable corridor in India. A uniformed BSAH senior
> riding instructor in neat khaki/olive equestrian attire checks the leather saddle fit behind the shoulder of a glossy dark
> bay Marwari horse, while a young Indian school cadet in a black riding helmet and navy blazer stands calmly at the horse's
> head holding the leather lead rein. Warm natural morning side-light, rich saddle leather and brass hardware detail, shallow
> depth of field, authentic 85mm lens photography, realistic skin and coat texture, no CGI, no artificial glow.

Note: the owner's prompt dresses the cadet in a navy blazer; elsewhere the BSAH uniform is a black riding jacket. Use the
owner's wording as written unless the owner says otherwise.

---

## What Claude does when the files land

- **A:** points `editorialGalleries.science` (`lib/content/marwari-editorial.ts`) at the five new files, with alt text that
  describes the cadet in each frame, and replaces the "used with the photographers' permission" credit for that gallery.
- **B:** points slides 1–4 of `EQUIPMENT_SLIDES` (`components/sections/equipment/EquipmentCrispHeader.tsx`) and the four
  palette tiles (`components/sections/editorial/ReferencePanels.tsx`) at the studio set.
- **C:** repoints the `equipmentSaddling` key in `lib/content/media.ts` to the new file, with new alt text and focus.
