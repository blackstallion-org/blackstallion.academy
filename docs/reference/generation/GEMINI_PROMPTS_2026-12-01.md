# Gemini prompts, 1 Dec 2026 (49 images)

Prepared 1 Dec 2026 from the owner's phone-and-laptop review. One prompt per image, ready to paste into the Gemini app; the same jobs are in `scripts/gemini-jobs.json` (ids below) for `node scripts/gemini-image.mjs --only <id>`. Each prompt below already includes its house style and the no-text line, so paste it as it is.

## How to use

1. In the Gemini app choose **Create image** (the higher-quality image model if offered). Start a **new chat for each image** so earlier pictures do not leak in.
2. Upload the files under **Upload first** (they are in the repo; open the link and download), then paste the prompt.
3. Check the result against **Reject if not**. Regenerate rather than accept a near miss: ears, hands and the uniform are where these models fail.
4. Save the full-size original (PNG or JPG) named as **Return as** and send the files back. (Gemini's small sparkle in the corner is fine: `scripts/gemini-unmark.py` reverses it exactly before install.) I convert them to WebP + AVIF, switch on their slots (`lib/content/backdrops.ts`, `lib/content/pushkar.ts`, the gallery in `lib/content/marwari-editorial.ts`, the /journal plate), check 390 and 1440 px, and merge.

**Rules for every image:** no text, digits, logos or watermarks; cadets are 10–16, in the navy BSAH uniform, helmet on when mounted; Marwari ears curve inward at the tips; Indian settings; no banners, temples, idols, religious figures or mythology; no blood or gore.

## Index

| # | Id | Aspect | Return as | Website section |
|---|---|---|---|---|
| 01 | `journal-kala` | 4:5 | `journal-kala.png` | /journal · the Traditional Lore, plate I (Kaal, the black horse). Replaces kalaPortrait there; /why keeps its own plate. |
| 02 | `curriculum-cadet-01` | 1:1 | `curriculum-cadet-01.png` | /curriculum · 'Lesson by lesson' gallery, 'On the lead'. Replaces the horse-only picture. |
| 03 | `curriculum-cadet-02` | 3:4 | `curriculum-cadet-02.png` | /curriculum · 'Lesson by lesson' gallery, 'Waiting'. Replaces the horse-only picture. |
| 04 | `curriculum-cadet-03` | 1:1 | `curriculum-cadet-03.png` | /curriculum · 'Lesson by lesson' gallery, 'Square'. Replaces the horse-only picture. |
| 05 | `curriculum-cadet-04` | 1:1 | `curriculum-cadet-04.png` | /curriculum · 'Lesson by lesson' gallery, 'In the field'. Replaces the horse-only picture. |
| 06 | `curriculum-cadet-05` | 3:4 | `curriculum-cadet-05.png` | /curriculum · 'Lesson by lesson' gallery, 'Presented'. Replaces the horse-only picture. |
| 07 | `curriculum-cadet-06` | 3:4 | `curriculum-cadet-06.png` | /curriculum · 'Lesson by lesson' gallery, 'Attention'. Replaces the horse-only picture. |
| 08 | `dither-why-truth` | 16:9 | `why-truth.png` | /why · 'The sovereign truth: A horse cannot be deceived by an algorithm.' Ordered-dither picture behind the quotation. |
| 09 | `dither-why-anchor` | 16:9 | `why-anchor.png` | /why · 'A screen rewards speed and distraction; a horse demands presence, patience, and self-command.' Ordered-dither picture behind the quotation. |
| 10 | `dither-curriculum-trait` | 16:9 | `curriculum-trait.png` | /curriculum · 'The warrior trait: Every drill maps to a character a leader needs.' Ordered-dither picture behind the quotation. |
| 11 | `dither-tournaments-doctrine` | 16:9 | `tournaments-doctrine.png` | /tournaments · 'The circuit doctrine: Victory belongs to the disciplined rein.' Ordered-dither picture behind the quotation. |
| 12 | `dither-fleet-registry` | 16:9 | `fleet-registry.png` | /fleet · 'Beyond the registry: No two horses tell the same story.' Ordered-dither picture behind the quotation. |
| 13 | `dither-cadets-hello` | 16:9 | `cadets-hello.png` | /cadets · 'The first lesson, remembered: Confidence begins with a quiet hello.' Ordered-dither picture behind the quotation. |
| 14 | `dither-parents-vow` | 16:9 | `parents-vow.png` | /parents · 'The guardian vow: You watch them discover who they are.' Ordered-dither picture behind the quotation. |
| 15 | `dither-legend-arabian` | 4:5 | `legend-arabian.png` | **Superseded 2 Dec 2026** · was: /legend#desert-ancestry · the Arabian horse beside the narrative, in the shimmering 'Portrait art' dither. The panel now plays the owner's gallop film; the delivered picture is kept, unused. |
| 16 | `backdrop-home-difference` | 16:9 | `home-difference.png` | / · 'Why we exist: Not a recreational riding club. A character crucible.' Painted backdrop behind the text. |
| 17 | `backdrop-about-creed` | 16:9 | `about-creed.png` | /about · 'The Sovereign Creed: Master yourself first. Then the horse.' Painted backdrop behind the text. |
| 18 | `backdrop-safety-doctrine` | 16:9 | `safety-doctrine.png` | /safety · 'Cavalry shield doctrine: Safety is never the absence of challenge.' Painted backdrop behind the text. |
| 19 | `backdrop-legend-1193` | 16:9 | `legend-1193.png` | /legend · '1193 · Out of Kannauj, into the Thar.' Painted backdrop behind the text. |
| 20 | `backdrop-legend-1576` | 16:9 | `legend-1576.png` | /legend · '1576 · The horse that would not leave the field.' Painted backdrop behind the text. |
| 21 | `backdrop-legend-eight-hundred` | 16:9 | `legend-eight-hundred.png` | /legend · 'Eight hundred years, handed to your child.' Painted backdrop behind the text. |
| 22 | `backdrop-why-crucible` | 16:9 | `why-crucible.png` | /why · 'The Sovereign Crucible' Painted backdrop behind the text. |
| 23 | `backdrop-why-train` | 16:9 | `why-train.png` | /why · 'What we train for.' Painted backdrop behind the text. |
| 24 | `backdrop-tournaments-council` | 16:9 | `tournaments-council.png` | /tournaments · 'The governing council: School Tent Pegging Council of India' Painted backdrop behind the text. |
| 25 | `backdrop-fleet-welfare` | 16:9 | `fleet-welfare.png` | /fleet · 'Welfare: the six principles' Painted backdrop behind the text. |
| 26 | `backdrop-cadets-pathway` | 16:9 | `cadets-pathway.png` | /cadets · 'From the school arena to the federation' Painted backdrop behind the text. |
| 27 | `backdrop-director-origin` | 16:9 | `director-origin.png` | /director · 'Origin' Painted backdrop behind the text. |
| 28 | `backdrop-stpci-pathway` | 16:9 | `stpci-pathway.png` | /stpci · 'The federation pathway' Painted backdrop behind the text. |
| 29 | `backdrop-app-pillars` | 16:9 | `app-pillars.png` | /app · 'One record, three audiences.' Painted backdrop behind the text. |
| 30 | `backdrop-journal-vow` | 16:9 | `journal-vow.png` | /journal · 'They called the black horse an omen. We call it a vow.' Painted backdrop behind the text. |
| 31 | `backdrop-story-pratap-afterword` | 16:9 | `story-pratap-afterword.png` | /story/pratap-chetak · the afterword Painted backdrop behind the text. |
| 32 | `backdrop-story-lakshmibai-afterword` | 16:9 | `story-lakshmibai-afterword.png` | /story/rani-lakshmibai · the afterword Painted backdrop behind the text. |
| 33 | `pushkar-01-fairground` | 16:9 | `pushkar-01-fairground.png` | /history/pushkar · storyline 1 of 15, the fairground at dusk |
| 34 | `pushkar-02-dunes` | 4:3 | `pushkar-02-dunes.png` | /history/pushkar · storyline 3 of 15, the dunes at first light |
| 35 | `pushkar-03-horse-lines` | 4:3 | `pushkar-03-horse-lines.png` | /history/pushkar · storyline 7 of 15, the horse lines |
| 36 | `pushkar-04-evening-ride` | 4:3 | `pushkar-04-evening-ride.png` | /history/pushkar · storyline 13 of 15, the evening ride |
| 37 | `pushkar-05-reading` | 4:3 | `pushkar-05-reading.png` | /history/pushkar · storyline 15 of 15, the lesson |
| 38 | `map-paper` | 16:9 | `map-paper.png` | /horses-of-india-and-the-world · aged-paper texture laid over the chart drawn in code (it must carry no geography). |
| 39 | `pushkar-06-road-in` | 16:9 | `pushkar-06-road-in.png` | /history/pushkar · storyline 2 of 15, the road in (not on the page yet) |
| 40 | `pushkar-07-camp` | 4:3 | `pushkar-07-camp.png` | /history/pushkar · storyline 4 of 15, making camp (not on the page yet) |
| 41 | `pushkar-08-grooming` | 4:3 | `pushkar-08-grooming.png` | /history/pushkar · storyline 5 of 15, dawn grooming (not on the page yet) |
| 42 | `pushkar-09-dressing` | 4:3 | `pushkar-09-dressing.png` | /history/pushkar · storyline 6 of 15, dressing the horse (not on the page yet) |
| 43 | `pushkar-10-ears` | 1:1 | `pushkar-10-ears.png` | /history/pushkar · storyline 8 of 15, the ears (not on the page yet) |
| 44 | `pushkar-11-trial` | 4:3 | `pushkar-11-trial.png` | /history/pushkar · storyline 9 of 15, the trial (not on the page yet) |
| 45 | `pushkar-12-bargain` | 4:3 | `pushkar-12-bargain.png` | /history/pushkar · storyline 10 of 15, the bargain (not on the page yet) |
| 46 | `pushkar-13-farrier` | 4:3 | `pushkar-13-farrier.png` | /history/pushkar · storyline 11 of 15, the farrier (not on the page yet) |
| 47 | `pushkar-14-judging` | 16:9 | `pushkar-14-judging.png` | /history/pushkar · storyline 12 of 15, the judging (not on the page yet) |
| 48 | `pushkar-15-night` | 4:3 | `pushkar-15-night.png` | /history/pushkar · storyline 14 of 15, night camp (not on the page yet) |
| 49 | `map-antique-base` | 16:9 | `map-antique-base.png` | /legend · Desert Ancestry scene 02 "Across the sea lanes": the painted antique chart the animated film is laid over (no text in the picture). |

---

## The repeated picture

### 01 · `journal-kala`

- **Website section:** /journal · the Traditional Lore, plate I (Kaal, the black horse). Replaces kalaPortrait there; /why keeps its own plate.
- **Aspect ratio:** 4:5 · **Return as:** `journal-kala.png` · **Ships as:** `public/media/journal-kala.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** a different picture from the /why 'Plate I' (no seamless studio ground, no frontal head-and-neck pose); ears true to breed.

```text
A black Marwari stallion stands in the half-open doorway of a sandstone stable at first light, head and neck turned to look out, the light catching one eye and the edge of the mane. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Calm, alert, a little wary. Real coat, fine hairs, documentary feel. Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:5, high resolution.
```


---

## Curriculum gallery: cadets with their horses

### 02 · `curriculum-cadet-01`

- **Website section:** /curriculum · 'Lesson by lesson' gallery, 'On the lead'. Replaces the horse-only picture.
- **Aspect ratio:** 1:1 · **Return as:** `curriculum-cadet-01.png` · **Ships as:** `public/images/marwari-editorial/curriculum-cadet-01.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp), [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the cadet's age (10 to 16), the navy uniform and helmet, both hands correct, ears true to breed.

```text
A young cadet (about 12) walks a black Marwari on a loose lead rope across a sand arena, looking ahead, the horse's head level beside the cadet's shoulder. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Indian school arena setting. Real faces, natural posture, no posing for the camera. Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 1:1, high resolution.
```

### 03 · `curriculum-cadet-02`

- **Website section:** /curriculum · 'Lesson by lesson' gallery, 'Waiting'. Replaces the horse-only picture.
- **Aspect ratio:** 3:4 · **Return as:** `curriculum-cadet-02.png` · **Ships as:** `public/images/marwari-editorial/curriculum-cadet-02.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp), [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the cadet's age (10 to 16), the navy uniform and helmet, both hands correct, ears true to breed.

```text
A young cadet (about 11) stands quietly at a black Marwari's shoulder at the mounting block, reins gathered in one gloved hand, waiting for the instructor's word. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Indian school arena setting. Real faces, natural posture, no posing for the camera. Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 3:4, high resolution.
```

### 04 · `curriculum-cadet-03`

- **Website section:** /curriculum · 'Lesson by lesson' gallery, 'Square'. Replaces the horse-only picture.
- **Aspect ratio:** 1:1 · **Return as:** `curriculum-cadet-03.png` · **Ships as:** `public/images/marwari-editorial/curriculum-cadet-03.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp), [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the cadet's age (10 to 16), the navy uniform and helmet, both hands correct, ears true to breed.

```text
A cadet (about 14) sits tall on a black Marwari halted square in the centre of a sand arena, hands still, the horse's four legs squarely under it. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Indian school arena setting. Real faces, natural posture, no posing for the camera. Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 1:1, high resolution.
```

### 05 · `curriculum-cadet-04`

- **Website section:** /curriculum · 'Lesson by lesson' gallery, 'In the field'. Replaces the horse-only picture.
- **Aspect ratio:** 1:1 · **Return as:** `curriculum-cadet-04.png` · **Ships as:** `public/images/marwari-editorial/curriculum-cadet-04.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp), [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the cadet's age (10 to 16), the navy uniform and helmet, both hands correct, ears true to breed.

```text
A cadet (about 13) rides a bay Marwari at a walk across an open field on a hazy morning, a line of trees behind. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Indian school arena setting. Real faces, natural posture, no posing for the camera. Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 1:1, high resolution.
```

### 06 · `curriculum-cadet-05`

- **Website section:** /curriculum · 'Lesson by lesson' gallery, 'Presented'. Replaces the horse-only picture.
- **Aspect ratio:** 3:4 · **Return as:** `curriculum-cadet-05.png` · **Ships as:** `public/images/marwari-editorial/curriculum-cadet-05.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp), [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the cadet's age (10 to 16), the navy uniform and helmet, both hands correct, ears true to breed.

```text
A cadet (about 15) stands at attention holding a black Marwari in hand for inspection while an older instructor in olive looks the horse over. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Indian school arena setting. Real faces, natural posture, no posing for the camera. Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 3:4, high resolution.
```

### 07 · `curriculum-cadet-06`

- **Website section:** /curriculum · 'Lesson by lesson' gallery, 'Attention'. Replaces the horse-only picture.
- **Aspect ratio:** 3:4 · **Return as:** `curriculum-cadet-06.png` · **Ships as:** `public/images/marwari-editorial/curriculum-cadet-06.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp), [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the cadet's age (10 to 16), the navy uniform and helmet, both hands correct, ears true to breed.

```text
Three cadets (11 to 15) stand at attention in a row, each at the head of their horse, in a stable yard at dawn. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. Indian school arena setting. Real faces, natural posture, no posing for the camera. Cinematic film still, 35mm anamorphic lens, low-key chiaroscuro, single warm key light from upper left, deep black-brown shadows, warm sepia and antique gold grade, fine dust in the air, heavy film grain, shallow depth of field, photorealistic. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 3:4, high resolution.
```


---

## Quotation backdrops (ordered dither) and the Arabian horse

### 08 · `dither-why-truth`

- **Website section:** /why · 'The sovereign truth: A horse cannot be deceived by an algorithm.' Ordered-dither picture behind the quotation.
- **Aspect ratio:** 16:9 · **Return as:** `why-truth.png` · **Ships as:** `public/images/backdrops/dither/why-truth.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** most of the frame pure black; one clear subject; no text.

```text
A black Marwari's head in profile, one eye catching the light, the curve of the ear and the line of the jaw rim-lit gold. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 09 · `dither-why-anchor`

- **Website section:** /why · 'A screen rewards speed and distraction; a horse demands presence, patience, and self-command.' Ordered-dither picture behind the quotation.
- **Aspect ratio:** 16:9 · **Return as:** `why-anchor.png` · **Ships as:** `public/images/backdrops/dither/why-anchor.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** most of the frame pure black; one clear subject; no text.

```text
A young cadet's gloved hands holding the reins lightly against a black horse's neck, the mane and the leather catching the light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 10 · `dither-curriculum-trait`

- **Website section:** /curriculum · 'The warrior trait: Every drill maps to a character a leader needs.' Ordered-dither picture behind the quotation.
- **Aspect ratio:** 16:9 · **Return as:** `curriculum-trait.png` · **Ships as:** `public/images/backdrops/dither/curriculum-trait.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** most of the frame pure black; one clear subject; no text.

```text
A cadet in a navy jacket and black helmet on a dark bay Marwari at a collected trot, lance held level, seen side-on. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 11 · `dither-tournaments-doctrine`

- **Website section:** /tournaments · 'The circuit doctrine: Victory belongs to the disciplined rein.' Ordered-dither picture behind the quotation.
- **Aspect ratio:** 16:9 · **Return as:** `tournaments-doctrine.png` · **Ships as:** `public/images/backdrops/dither/tournaments-doctrine.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** most of the frame pure black; one clear subject; no text.

```text
The tip of a lance lifting a wooden tent peg out of the sand at the gallop, sand spraying, the rider's gloved hand on the reins at the edge of the light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 12 · `dither-fleet-registry`

- **Website section:** /fleet · 'Beyond the registry: No two horses tell the same story.' Ordered-dither picture behind the quotation.
- **Aspect ratio:** 16:9 · **Return as:** `fleet-registry.png` · **Ships as:** `public/images/backdrops/dither/fleet-registry.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** most of the frame pure black; one clear subject; no text.

```text
Three Marwari heads side by side over a stable door, a black, a bay and a grey, each lit from one side, ears curving inward. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 13 · `dither-cadets-hello`

- **Website section:** /cadets · 'The first lesson, remembered: Confidence begins with a quiet hello.' Ordered-dither picture behind the quotation.
- **Aspect ratio:** 16:9 · **Return as:** `cadets-hello.png` · **Ships as:** `public/images/backdrops/dither/cadets-hello.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** most of the frame pure black; one clear subject; no text.

```text
A child's open hand offered a short way from a black horse's muzzle, the horse leaning in to smell it. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 14 · `dither-parents-vow`

- **Website section:** /parents · 'The guardian vow: You watch them discover who they are.' Ordered-dither picture behind the quotation.
- **Aspect ratio:** 16:9 · **Return as:** `parents-vow.png` · **Ships as:** `public/images/backdrops/dither/parents-vow.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** most of the frame pure black; one clear subject; no text.

```text
A parent seen from behind at an arena rail, watching a young rider in a pool of light out in the arena. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A photograph made for an ordered-dither effect: the subject isolated by one hard warm light against a near-black background, strong contrast and clean edges, large areas of pure black, no haze. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 15 · `dither-legend-arabian` (superseded 2 Dec 2026: the panel now plays the owner's gallop film, `components/sections/legend/GallopPanel.tsx`; the delivered picture stays in the repo, unused)

- **Website section:** /legend#desert-ancestry · the Arabian horse beside the narrative, in the shimmering 'Portrait art' dither (fallback if no free-licence photo is used).
- **Aspect ratio:** 4:5 · **Return as:** `legend-arabian.png` · **Ships as:** `public/images/backdrops/dither/legend-arabian.webp` (+ `.avif`)
- **Reject if not:** an Arabian head (dished face), not a Marwari; four legs correct; no rider; no text.

```text
A grey Arabian stallion rearing high, forelegs striking, mane and tail thrown by a desert wind, nostrils flared, eye wild, sand lifting around its hind legs; backlit by a low sun through blowing dust, a cinematic, aggressive moment, against a dark storm sky. Real anatomy, the classic Arabian dished face and high tail. Photorealistic film still, 85mm, strong contrast, deep shadows. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:5, high resolution.
```


---

## Painted backdrops behind story text

### 16 · `backdrop-home-difference`

- **Website section:** / · 'Why we exist: Not a recreational riding club. A character crucible.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `home-difference.png` · **Ships as:** `public/images/backdrops/home-difference.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A young cadet sits tall on a black Marwari at a halt in a sand arena at dusk, an older instructor standing at the horse's head, both quiet. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 17 · `backdrop-about-creed`

- **Website section:** /about · 'The Sovereign Creed: Master yourself first. Then the horse.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `about-creed.png` · **Ships as:** `public/images/backdrops/about-creed.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A teenage girl cadet rides a bay horse at a collected walk, seen from the side, upright and calm, golden dust in the air. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 18 · `backdrop-safety-doctrine`

- **Website section:** /safety · 'Cavalry shield doctrine: Safety is never the absence of challenge.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `safety-doctrine.png` · **Ships as:** `public/images/backdrops/safety-doctrine.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
An instructor checks a young cadet's helmet strap beside a calm saddled horse in a stable doorway, lantern light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 19 · `backdrop-legend-1193`

- **Website section:** /legend · '1193 · Out of Kannauj, into the Thar.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `legend-1193.png` · **Ships as:** `public/images/backdrops/legend-1193.webp` (+ `.avif`)
- **Reject if not:** the right two thirds dark and calm (text sits there); the subject in the left third; no text, no gore.

```text
A long column of twelfth-century Rajput horsemen and their families crossing the dunes of the Thar at dusk, horses with inward-curving ears, a dust cloud lit by the low sun. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the left third of the frame; the right two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 20 · `backdrop-legend-1576`

- **Website section:** /legend · '1576 · The horse that would not leave the field.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `legend-1576.png` · **Ships as:** `public/images/backdrops/legend-1576.webp` (+ `.avif`)
- **Reject if not:** the right two thirds dark and calm (text sits there); the subject in the left third; no text, no gore.

```text
A Rajput horseman on a grey stallion galloping clear of a hillside battle through smoke and dust in the Aravalli hills, the horse straining forward; no blood, no wounds shown, no weapons raised toward the viewer. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the left third of the frame; the right two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 21 · `backdrop-legend-eight-hundred`

- **Website section:** /legend · 'Eight hundred years, handed to your child.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `legend-eight-hundred.png` · **Ships as:** `public/images/backdrops/legend-eight-hundred.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
An elderly Marwar horseman in a white turban hands the reins of a black Marwari to a young cadet in a sandstone courtyard at golden hour. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 22 · `backdrop-why-crucible`

- **Website section:** /why · 'The Sovereign Crucible' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `why-crucible.png` · **Ships as:** `public/images/backdrops/why-crucible.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A cadet stands alone at a horse's head in a dim stable aisle at dawn, window light on both faces, utterly still. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 23 · `backdrop-why-train`

- **Website section:** /why · 'What we train for.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `why-train.png` · **Ships as:** `public/images/backdrops/why-train.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A cadet walks a horse past a row of tent pegs with a lance held upright while an instructor watches from the rail. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 24 · `backdrop-tournaments-council`

- **Website section:** /tournaments · 'The governing council: School Tent Pegging Council of India' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `tournaments-council.png` · **Ships as:** `public/images/backdrops/tournaments-council.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A line of mounted cadets in navy, lances upright, in front of a covered arena pavilion in the evening, plain pennons without any marks. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 25 · `backdrop-fleet-welfare`

- **Website section:** /fleet · 'Welfare: the six principles' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `fleet-welfare.png` · **Ships as:** `public/images/backdrops/fleet-welfare.webp` (+ `.avif`)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A veterinarian listening to a black horse's flank with a stethoscope while a groom holds the lead rope, in a whitewashed stable. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 26 · `backdrop-cadets-pathway`

- **Website section:** /cadets · 'From the school arena to the federation' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `cadets-pathway.png` · **Ships as:** `public/images/backdrops/cadets-pathway.webp` (+ `.avif`)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
Cadets riding in formation across a sand arena at dawn, lances upright, the haze turning gold. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 27 · `backdrop-director-origin`

- **Website section:** /director · 'Origin' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `director-origin.png` · **Ships as:** `public/images/backdrops/director-origin.webp` (+ `.avif`)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A grey-moustached former cavalry instructor in olive, hands behind his back, watching an empty arena at first light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 28 · `backdrop-stpci-pathway`

- **Website section:** /stpci · 'The federation pathway' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `stpci-pathway.png` · **Ships as:** `public/images/backdrops/stpci-pathway.webp` (+ `.avif`)
- **Upload first:** [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A mounted cadet at the head of a tent-pegging lane, lance lowered, the lane stretching away to a single distant peg at dawn. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. The cadet wears the academy's navy riding jacket with brass buttons, white breeches, tall black boots and a black riding helmet with its chin strap fastened. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 29 · `backdrop-app-pillars`

- **Website section:** /app · 'One record, three audiences.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `app-pillars.png` · **Ships as:** `public/images/backdrops/app-pillars.webp` (+ `.avif`)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A parent and child at a stable rail in the evening, the child pointing at a horse looking over its door, a lantern between them. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 30 · `backdrop-journal-vow`

- **Website section:** /journal · 'They called the black horse an omen. We call it a vow.' Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `journal-vow.png` · **Ships as:** `public/images/backdrops/journal-vow.webp` (+ `.avif`)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A black Marwari stallion stands alone in a moonlit sandstone courtyard, ears curving inward, solemn and still. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 31 · `backdrop-story-pratap-afterword`

- **Website section:** /story/pratap-chetak · the afterword Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `story-pratap-afterword.png` · **Ships as:** `public/images/backdrops/story-pratap-afterword.webp` (+ `.avif`)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A Rajput warrior kneels beside a grey stallion drinking at a stream in the Aravalli hills at dusk, the horse tired but standing; no wounds shown. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 32 · `backdrop-story-lakshmibai-afterword`

- **Website section:** /story/rani-lakshmibai · the afterword Painted backdrop behind the text.
- **Aspect ratio:** 16:9 · **Return as:** `story-lakshmibai-afterword.png` · **Ships as:** `public/images/backdrops/story-lakshmibai-afterword.webp` (+ `.avif`)
- **Reject if not:** the left two thirds dark and calm (text sits there); the subject in the right third; no text, no gore.

```text
A woman rider in a nineteenth-century Maratha riding dress sits a horse at a fortress gate at dawn, dignified, the reins gathered, no weapon drawn. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. A dark oil painting in the manner of a 19th-century academic master: low-key umber and warm sepia, one warm light source, rich brushwork and visible canvas texture, deep soft shadows. The subject sits in the right third of the frame; the left two thirds fall into calm, low-detail shadow where lines of text will be set. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```


---

## The Pushkar Fair: a storyline in 15 miniatures

One story, in order: the road in, the camp, the horses made ready, read, tried, bargained for and judged, the evening ride, the night, and the lesson a cadet takes home. Pictures 1, 3, 7, 13 and 15 are the five the page already uses; the other ten are new and wait for the page. Keep one hand across all fifteen: the same Marwar-school palette, gold borders and paper, so they read as one manuscript.

### 33 · `pushkar-01-fairground` · story 1 of 15: The fairground at dusk

- **Website section:** /history/pushkar · storyline 1 of 15, the fairground at dusk
- **Aspect ratio:** 16:9 · **Return as:** `pushkar-01-fairground.png` · **Ships as:** `public/images/pushkar/pushkar-01-fairground.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
The fairground at Pushkar at dusk: tents, camels and horses on the sand beside a lake, a rider on a decorated white horse in the foreground. No temples, no religious figures. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 39 · `pushkar-06-road-in` · story 2 of 15: The road in

- **Website section:** /history/pushkar · storyline 2 of 15, the road in (not on the page yet)
- **Aspect ratio:** 16:9 · **Return as:** `pushkar-06-road-in.png` · **Ships as:** `public/images/pushkar/pushkar-06-road-in.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
The road in: a long caravan of camels and Marwari horses led by herders in bright turbans crosses open sand toward the town of Pushkar, the low Aravalli ridge behind, dust gold in the afternoon light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 34 · `pushkar-02-dunes` · story 3 of 15: The dunes at first light

- **Website section:** /history/pushkar · storyline 3 of 15, the dunes at first light
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-02-dunes.png` · **Ships as:** `public/images/pushkar/pushkar-02-dunes.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
Tents and herds of camels across the dunes outside Pushkar at first light, herders in bright turbans walking the lines. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 40 · `pushkar-07-camp` · story 4 of 15: Making camp

- **Website section:** /history/pushkar · storyline 4 of 15, making camp (not on the page yet)
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-07-camp.png` · **Ships as:** `public/images/pushkar/pushkar-07-camp.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
Making camp at the fair: herders pitch a striped cloth tent on the sand, a boy tethers two Marwari horses to pegs, a woman tends a small cooking fire, camels resting behind, dusk. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 41 · `pushkar-08-grooming` · story 5 of 15: Dawn grooming

- **Website section:** /history/pushkar · storyline 5 of 15, dawn grooming (not on the page yet)
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-08-grooming.png` · **Ships as:** `public/images/pushkar/pushkar-08-grooming.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
Dawn grooming at the fair: a groom washes and brushes a grey Marwari stallion beside a stone water trough, water bright on its coat, other horses waiting at their pegs in the soft early light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 42 · `pushkar-09-dressing` · story 6 of 15: Dressing the horse

- **Website section:** /history/pushkar · storyline 6 of 15, dressing the horse (not on the page yet)
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-09-dressing.png` · **Ships as:** `public/images/pushkar/pushkar-09-dressing.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
Dressing the horse for the fair: two men fit an embroidered saddle cloth, silver ornaments and a tasselled red bridle on a bay Marwari, more trappings laid out on a carpet beside them. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 35 · `pushkar-03-horse-lines` · story 7 of 15: The horse lines

- **Website section:** /history/pushkar · storyline 7 of 15, the horse lines
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-03-horse-lines.png` · **Ships as:** `public/images/pushkar/pushkar-03-horse-lines.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
A line of Marwari horses tethered at the fair; a breeder in a white turban lifts a black stallion's head to show its inward-curving ears to a buyer. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 43 · `pushkar-10-ears` · story 8 of 15: The ears

- **Website section:** /history/pushkar · storyline 8 of 15, the ears (not on the page yet)
- **Aspect ratio:** 1:1 · **Return as:** `pushkar-10-ears.png` · **Ships as:** `public/images/pushkar/pushkar-10-ears.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
A close study of a black Marwari stallion's head in profile against a plain gold ground, the inward-curving ear tips almost touching, a decorated headstall, the eye calm and alert. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 1:1, high resolution.
```

### 44 · `pushkar-11-trial` · story 9 of 15: The trial

- **Website section:** /history/pushkar · storyline 9 of 15, the trial (not on the page yet)
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-11-trial.png` · **Ships as:** `public/images/pushkar/pushkar-11-trial.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
The trial: a handler leads a chestnut Marwari out at a brisk trot along a sand lane between tents while a buyer in a white turban and his son watch closely from the side. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 45 · `pushkar-12-bargain` · story 10 of 15: The bargain

- **Website section:** /history/pushkar · storyline 10 of 15, the bargain (not on the page yet)
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-12-bargain.png` · **Ships as:** `public/images/pushkar/pushkar-12-bargain.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed; no money shown.

```text
The bargain: a breeder and a buyer sit facing each other on a patterned carpet under a cloth awning, their hands clasped to seal the deal, the bay Marwari standing behind them; no money shown. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 46 · `pushkar-13-farrier` · story 11 of 15: The farrier

- **Website section:** /history/pushkar · storyline 11 of 15, the farrier (not on the page yet)
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-13-farrier.png` · **Ships as:** `public/images/pushkar/pushkar-13-farrier.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
The farrier at the fair: a farrier crouches to fit a shoe to a horse's hind hoof on a small anvil, a boy holds the halter of the patient Marwari, tools laid on a cloth beside him. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 47 · `pushkar-14-judging` · story 12 of 15: The judging

- **Website section:** /history/pushkar · storyline 12 of 15, the judging (not on the page yet)
- **Aspect ratio:** 16:9 · **Return as:** `pushkar-14-judging.png` · **Ships as:** `public/images/pushkar/pushkar-14-judging.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
The judging: decorated Marwari horses are presented one by one in an open sand ring before a row of seated judges under an awning, spectators standing along the rope around the ring. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

### 36 · `pushkar-04-evening-ride` · story 13 of 15: The evening ride

- **Website section:** /history/pushkar · storyline 13 of 15, the evening ride
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-04-evening-ride.png` · **Ships as:** `public/images/pushkar/pushkar-04-evening-ride.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
Riders on decorated Marwari horses parade through the fairground at sunset, crowds and tents on either side. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 48 · `pushkar-15-night` · story 14 of 15: Night camp

- **Website section:** /history/pushkar · storyline 14 of 15, night camp (not on the page yet)
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-15-night.png` · **Ships as:** `public/images/pushkar/pushkar-15-night.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed.

```text
Night camp at the fair: lanterns glow among the tents, Marwari horses rest at their pegs, a herder sits by a small fire under a sky full of stars, a camel asleep nearby. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

### 37 · `pushkar-05-reading` · story 15 of 15: The lesson

- **Website section:** /history/pushkar · storyline 15 of 15, the lesson
- **Aspect ratio:** 4:3 · **Return as:** `pushkar-05-reading.png` · **Ships as:** `public/images/pushkar/pushkar-05-reading.webp` (+ `.avif`)
- **Upload first:** [`eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp), [`navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp), [`navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp)
- **Reject if not:** the Marwar-school miniature look (flat perspective, gold, aged paper); no temples, idols, ghats or religious figures; ears true to breed; the rider in the navy BSAH jacket.

```text
An old breeder and a young rider in a navy jacket stand at a Marwari's head; the breeder points to the horse's ear. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

---

## The chart paper

### 38 · `map-paper`

- **Website section:** /horses-of-india-and-the-world · aged-paper texture laid over the chart drawn in code (it must carry no geography).
- **Aspect ratio:** 16:9 · **Return as:** `map-paper.png` · **Ships as:** `public/images/backdrops/map-paper.webp` (+ `.avif`)
- **Reject if not:** completely blank paper: no map, no lines, no text.

```text
Seamless texture of an old cartographer's paper sheet, warm ivory with soft foxing, faint tea stains, a few soft creases and worn edges; flat, evenly lit, nothing drawn on it: no lines, no coastlines, no compass, no shapes. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

---

## The antique chart (Desert Ancestry scene 02)

### 49 · `map-antique-base`

- **Website section:** /legend#desert-ancestry · "Across the sea lanes". The film (scripts/sea-lanes/) is drawn in code on aged paper today; this painting becomes its base layer, and the ports are re-pinned to it (`scripts/sea-lanes/`).
- **Aspect ratio:** 16:9 · **Return as:** `map-antique-base.png` · **Ships as:** `public/images/backdrops/map-antique-base.webp` (+ `.avif`)
- **Reject if not:** Arabia clearly on the left and India on the right with the sea between; engraved, not cartoon; ships, sea creatures and two compass roses in the sea; **no text of any kind** (cartouches empty); no modern borders.

```text
An antique engraved sea chart of the Arabian Sea region in the manner of an 18th-century French cartographer: the Arabian peninsula and the Red Sea mouth on the left, Persia and the Persian Gulf across the top, the west coast of India on the right with the Gulf of Cambay and the Thar desert inland. Fine copper-plate engraving in sepia and iron-gall ink on aged cream paper with foxing and soft creases; coastal water-lines following every coast, hachured mountains, tiny dotted deserts; in the open sea two great carved compass roses with rhumb lines, several Arab dhows with lateen sails and a few European carracks under sail, a sea serpent and a whale; a double-ruled border with degree ticks. Leave the cartouche panels and every label empty. Geography must read clearly: Arabia on the left, India on the right, the sea between. No text, no lettering, no numbers, no place names, no logos, no watermark. Aspect ratio 16:9, high resolution.
```
