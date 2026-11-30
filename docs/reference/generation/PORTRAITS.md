# Chapter 14 · the twelve studbook portraits (and frame III)

The founder's Chapter 14 directive (29 Nov 2026) asks for twelve original portraits (7 Marwari, 5 Kathiawari) made from real reference
photographs, every one on the same clean neutral studio backdrop, with natural photographic texture. Both image services were out of
credits on 29 Nov 2026 (Higgsfield 0.25, Lupa 0), so this file and `portrait-batch.json` hold everything needed to run the batch the
moment Higgsfield is topped up. Until then /fleet shows the six matching studbook stills and a named plate for the other six.

## How to run

1. Top up Higgsfield (about 13 high-quality 2k images).
2. For each request in `portrait-batch.json`, call `media_import_url` with the reference's original Commons file URL and put the media id
   in `params.medias[0].value`. References are used only to keep each breed's anatomy true (ears, neck, build); they are not published.
3. `generate_image_batch` with the 13 requests (model `gpt_image_2_6`, 4:5, quality high, 2k; frame III is 16:9). One run, one backdrop.
4. Review all twelve side by side: same backdrop tone and light, no carpets, tassels, smoke or props, no plastic or CGI look, ears true to
   breed. Regenerate any that drift.
5. Install (the /fleet implementation merged in PR #32): save each portrait in `public/images/fleet/portraits/<id>.webp` (and
   `.avif`), add the stallion's id and file to `fleetPortraits` in `lib/content/fleet.ts` (the registry uses it in place of the
   interim `photo` or the named plate), set frame III's image in `lib/content/covenant.ts`, then `node scripts/media-manifest.mjs`.

## Prompts

The owner's two templates, verbatim, with the coat filled in, plus one fixed backdrop sentence so the series matches:

> Background: one seamless studio paper in a muted warm stone grey, evenly lit, identical in every portrait of the series; head, neck and chest framed in a 4:5 portrait crop, the horse's eye on the upper third.

Marwari template: "Editorial portrait photograph of a [COAT] Marwari stallion in three-quarter profile, characteristic gracefully curving inward ear tips, arched neck, natural glossy coat with fine individual hairs and subtle skin texture, calm attentive expression. Shot on a 85mm lens, soft natural studio key light, clean muted neutral background with no props or clutter, authentic documentary equestrian photography, realistic lighting, not CGI, not 3D render, not oversmoothed."

Kathiawari template: "Editorial portrait photograph of a [COAT] Kathiawari horse in three-quarter profile, compact athletic neck and distinctive inward-curving ear tips, natural coat sheen with fine hair detail and subtle natural imperfections, steady calm expression. Shot on an 85mm lens, soft directional natural-style studio light, matching clean muted neutral background across the series, realistic candid equestrian portrait, sharp focus on eyes and mane, no artificial glow, no plastic skin, no CGI."

## References (Wikimedia Commons)

| # | Stallion | Breed | Reference | Licence | Author |
| --- | --- | --- | --- | --- | --- |
| 01 | Kesar · The Warrior | Marwari | [Marwari_Ears.jpg](https://commons.wikimedia.org/wiki/File:Marwari_Ears.jpg) | CC BY-SA 4.0 | Rashvin.wiki |
| 02 | Arbudh · The Pillar | Marwari | [Marwari_Stallion.jpg](https://commons.wikimedia.org/wiki/File:Marwari_Stallion.jpg) | CC BY-SA 4.0 | Eklerean |
| 03 | Zilzal · The Tempest | Marwari | [Humayun,_Marwari_Stallion_of_Virendra_Kankariya.jpg](https://commons.wikimedia.org/wiki/File:Humayun,_Marwari_Stallion_of_Virendra_Kankariya.jpg) | Public domain | Virendra.kankariya |
| 04 | Dhananjay · The Archer | Marwari | [Marwari_(2134271556).jpg](https://commons.wikimedia.org/wiki/File:Marwari_(2134271556).jpg) | CC BY 2.0 | Christopher Macsurak |
| 05 | Shoorveer · The Fearless | Marwari | [Marwari_Mare_with_owner.jpg](https://commons.wikimedia.org/wiki/File:Marwari_Mare_with_owner.jpg) | CC BY-SA 4.0 | Kuldeep Singh Deep |
| 06 | Gajraj · The Commander | Marwari | [Grey_Rajasthan_horse_(Marwari),_village_east_of_Jodhpur.jpg](https://commons.wikimedia.org/wiki/File:Grey_Rajasthan_horse_(Marwari),_village_east_of_Jodhpur.jpg) | CC BY-SA 2.0 | T. L. Thompson |
| 07 | Pratap · The Glory | Marwari | [Jumping_Marwari_Stallion_-Rihtik.jpg](https://commons.wikimedia.org/wiki/File:Jumping_Marwari_Stallion_-Rihtik.jpg) | CC BY-SA 4.0 | Scmehta64 |
| 08 | Ranbanka · The Valiant | Kathiawari | [Kathi_breed.jpg](https://commons.wikimedia.org/wiki/File:Kathi_breed.jpg) | CC BY-SA 4.0 | Raghvendra99674010 |
| 09 | Suryavanshi · The Sunborn | Kathiawari | [Kathiawadi_Horse.jpg](https://commons.wikimedia.org/wiki/File:Kathiawadi_Horse.jpg) | CC0 | Apurba Biswas |
| 10 | Vajra · The Thunderbolt | Kathiawari | [Kathiawari_1.jpg](https://commons.wikimedia.org/wiki/File:Kathiawari_1.jpg) | CC BY-SA 4.0 | Raghvendra99674010 |
| 11 | Abhimanyu · The Prince | Kathiawari | [Kathiawari_2.jpg](https://commons.wikimedia.org/wiki/File:Kathiawari_2.jpg) | CC BY-SA 4.0 | Raghvendra99674010 |
| 12 | Yuvraj · The Heir | Kathiawari | [Kanayo_kathiawari_stallion.jpg](https://commons.wikimedia.org/wiki/File:Kanayo_kathiawari_stallion.jpg) | CC BY-SA 4.0 | Raghvendra99674010 |

The Commons search also found other Marwari photographs (Kentucky Horse Park filly and mare series, Castle Bijaipur, Shimla); they are
fallbacks if a reference above does not hold the anatomy. Credit is owed only if a reference itself is published, which it is not.
