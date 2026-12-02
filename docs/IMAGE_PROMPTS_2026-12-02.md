# Image prompts for Gemini, 2 Dec 2026

Two replacements from the owner's phone review (change 17). Generate each in Gemini (app, or `node scripts/gemini-image.mjs
--only <id>` with the jobs already in `scripts/gemini-jobs.json`), save it at the **target file**, and tell Claude it has landed.
Claude then swaps it in. Until then each page keeps its current picture.

Save as WebP (quality about 82) at the stated aspect; PNG is fine too, Claude converts it.

**Paste at the end of each prompt in the Gemini app (house style, the same line the script adds):**

> Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown
> shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic.
> No text, no lettering, no numbers, no logos, no signage, no watermark.

---

## 1 · Hair Whorls (The Traditional Lore, /journal, Part II · Devman vs. Anusudhal)

- **Target file:** `public/images/lore/hair-whorls-devman.webp` (a new file, so the grey horse used elsewhere,
  `legendGrey`, is not changed)
- **Aspect:** 4:5 portrait (1440 × 1800)
- **Job id:** `lore-hair-whorls`

> A dapple-grey Marwari stallion stands in a lantern-lit sandstone stable doorway in Rajasthan, body angled three-quarters
> away and neck turned back towards the camera, so the long hair whorl (bhanwar) running down the side of the neck is clearly
> visible: a spiral where the coat hair parts and swirls, then a ridge of hair running down the crest of the neck. Marwari
> ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A traditional
> silver-and-leather bridle with small brass bells, no saddle. Warm low lantern light raking across the neck so the whorl's
> swirl and ridge catch the light, dust in the air, worn stone and a carved arch behind. Real coat texture, every hair
> direction readable, calm eye.

## 2 · Formation (/curriculum "04 Formation"; the same picture also shows on /tent-pegging, /safety and /curriculum's drill scene)

The current picture shows riders in khaki police uniforms and caps. The replacement shows BSAH cadets.

- **Target file:** `public/images/marwari-editorial/curriculum-formation.webp` (replaces `currFormation` everywhere it is used)
- **Aspect:** 4:5 portrait (1440 × 1800)
- **Job id:** `curriculum-formation`

> Four cadets (12 to 15) ride four Marwari horses, two bay and two black, knee to knee in a straight line abreast across a wide
> sand arena at golden hour, heads level, the horses' strides matched, a rider-length of air on each side of the line, low
> dust rising from the hooves. The cadets wear the academy's navy riding jacket with brass buttons, white breeches, tall
> black boots and a black riding helmet with its chin strap fastened; backs upright, hands quiet, eyes forward. Marwari ears
> curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Indian school arena setting with
> a low wall and trees far behind. No police or military uniforms, no caps, no khaki. Real faces, natural posture, no posing
> for the camera.

**Check before sending:** helmets on every mounted cadet, chin straps fastened, ears curving inward (not hooked), no text or
logos, no extra limbs or merged horses in the line.
