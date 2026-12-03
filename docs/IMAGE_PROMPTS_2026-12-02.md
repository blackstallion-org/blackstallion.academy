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

## 3 · Horse-roads relief map (/horses-of-india-and-the-world, change 19)

The base painting for the horse-roads chart, in the look of a painted relief map (blue sea, mountains, desert). The routes,
ships, port dots and every name stay drawn by the site on top, so the painting must carry **no text at all**.

- **Attach this guide image** in Gemini: `docs/reference/maps/horse-roads-guide.png` (light = land, dark = sea). It is the exact
  coastline the routes are drawn on; the closer the painting follows it, the better the routes sit.
- **Target file:** `public/images/backdrops/horse-roads-relief.webp`
- **Aspect:** 16:9 (2048 × 1152 or larger)
- **Job id:** `chapters-horse-roads-relief` (the script sends the guide automatically)
- Do **not** add the house-style line to this one.

> An antique hand-painted relief map of the lands around the Arabian Sea, drawn to follow the attached reference image exactly: the light shapes in the reference are land and the dark shapes are sea, and every coastline must stay in the same place and the same shape (Arabia on the left, the Gulf of Aden at bottom left, the Persian Gulf across the top left narrowing to the Strait of Hormuz at top middle, the Gulf of Oman, the coast of Sindh, the Gulf of Khambhat and the west coast of India on the right). Teal-blue sea, deeper towards the open ocean, with soft pale depth bands along every coast. Land in warm sand and ochre. Painted shaded mountains: the Zagros ranges across Persia at the top, the Hindu Kush and Sulaiman ranges at top right, the low Aravalli hills in the middle right; the Arabian interior as pale desert with soft dunes; the Thar desert as pale dunes between Sindh and the Aravalli; the Indus as one thin blue river reaching the sea at Sindh. Aged-paper grain, soft vignette, muted warm antique-gold grade, gentle light from the upper left. Purely the land and sea: no text, no labels, no names, no borders, no frame, no compass, no routes or lines, no ships, no cities, no legend.

**Check before sending:** no lettering anywhere (AI maps love to add fake names), the Gulf and the Hormuz strait in the top
middle, the Indian coast running down the right third, no ships or lines.
