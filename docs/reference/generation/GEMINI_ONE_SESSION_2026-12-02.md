# One Gemini session: the 27 replacement images (2 Dec 2026)

Prepared 2 Dec 2026 from the owner's three laptop photos (/tournaments peg run, /fleet night cameras, /schools stalls) and the open image work of the other sessions. **One prompt to paste, one chat.** No paid API is called: you generate the pictures in the Gemini app.

## Status (2 Dec 2026, after the pictures were delivered)

The owner generated and sent pictures from this guide, and **another session wired them into the site under its own file names**. So:

- **Do not run these jobs, and do not `--install` a master with one of these names.** Each job in `scripts/gemini-jobs.json` now carries a `delivered` note. Three of them used to write to the files the site ships (`poster-india-v3`, `poster-world-v3`, `curr-formation-v2`); their output paths now point to `output/gemini/guide-only/`, which nothing reads.
- **Differences from the shots below:** the owner delivered the two posters (shots 11 and 12) as **3:4 portraits**, not the 16:9 asked for here; for Formation and Hair Whorls (shots 16 and 17) the owner chose pictures they pasted themselves over the ones this guide describes. Shots 18 to 27 (the Pushkar miniatures) are not part of that delivery.
- **Shipped names**, as reported by the wiring session (check them on main once it lands): `peg-*-v2`, `cctv-shoorveer/ranbanka/zilzal/gajraj`, `stalls-exterior/interior`, `cavalry-saddle-v2`, `stirrups-stainless`, `shoorveer-v2`, `journal-whorl-v2`, `curr-formation-v2`.

The prompts and cards below stay as the record of what was asked.

## How to use

1. Open the Gemini app, choose **Create image** (the higher-quality image model if offered), and start **one new chat** for this guide.
2. Download `gemini-one-session-refs.zip` and unzip it. Paste **The master prompt** (below) as your first message. Gemini will answer "Ready. Chapter 1: please attach ..."
3. Attach the reference files it names (they are listed per chapter below), type **GO**, and it makes shot 1. After each image, check it against **Reject if not** in that shot's card, type **REDO and the fault** if it fails, or **NEXT** to continue.
4. Download each result at full size and **rename it to the file name Gemini prints under the image** (it is also in the index). Send the files back; I convert them, put them on the pages, check 390 and 1440 px, and merge.

**If Gemini drifts** (it forgets the rules after many shots): open a fresh chat, paste the *Working rules + Rules for every image* part of the master prompt plus only the chapter you still need. Each shot card further down is also a **self-contained prompt** you can paste on its own.

**Posters (shots 11 and 12):** ask for the largest size you can (Nano Banana Pro in the app, or download at full size). If a poster comes back under about 2000 px wide, tell me and I keep the current poster; it is only worth swapping if it is sharper.

**Honest limit:** the Gemini app normally gives one to four pictures per reply, which is why the master prompt asks for one shot at a time. Asking for 27 at once would give you a few mixed-up pictures. One chat per chapter group keeps the same cadet, horse, arena and stable across a chapter.

Pictures from Gemini carry a small sparkle in the corner; `scripts/gemini-unmark.py` removes it exactly before install.

## Reference files to attach, by chapter (`gemini-one-session-refs.zip`)

| Chapter | Attach |
|---|---|
| 1 · The peg run (shots 1-4) | `REF-A-uniform-standing.jpg`, `REF-B-uniform-mounted.jpg`, `REF-D-marwari-ears.jpg` |
| 2 · The night stall cameras (shots 5-8) | `REF-D-marwari-ears.jpg` |
| 3 · The school stable (shots 9-10) | `REF-D-marwari-ears.jpg` |
| 4 · Held items (shots 11-15) | `REF-E-india-poster-current.jpg`, `REF-F-world-poster-current.jpg`, `REF-G-studio-set-horseshoes.jpg`, `REF-H-saddle-current.jpg`, `REF-I-stirrups-current.jpg`, `REF-J-portrait-backdrop-arbudh.jpg`, `REF-K-shoorveer-current.jpg`, `REF-D-marwari-ears.jpg` |
| 5 · Other sessions' pictures (shots 16-27) | `REF-A-uniform-standing.jpg`, `REF-B-uniform-mounted.jpg`, `REF-D-marwari-ears.jpg`, `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg` |

| File | What it is for | In the repo |
|---|---|---|
| `REF-A-uniform-standing.jpg` | The navy BSAH uniform, full figure | [`public/images/academy-uniforms/navy-standing.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-standing.webp) |
| `REF-B-uniform-mounted.jpg` | The black helmet with strap, mounted (copy the helmet only; ignore that horse's hooked ears) | [`public/images/academy-uniforms/navy-mounted.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-mounted.webp) |
| `REF-C-uniform-detail.jpg` | Embroidery, buttons and cuff | [`public/images/academy-uniforms/navy-detail.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/academy-uniforms/navy-detail.webp) |
| `REF-D-marwari-ears.jpg` | The correct Marwari lyre-shaped ears | [`public/media/eye.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/eye.webp) |
| `REF-E-india-poster-current.jpg` | Painting style and palette of the current India poster (style only, do not copy the composition) | [`public/images/history/india/poster.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/history/india/poster.webp) |
| `REF-F-world-poster-current.jpg` | Painting style and palette of the current World poster (style only, do not copy the composition) | [`public/images/history/world/poster.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/history/world/poster.webp) |
| `REF-G-studio-set-horseshoes.jpg` | The studio set's backdrop, light and colour grade (the saddle and the stirrups must match it) | [`public/images/equipment/studio-horseshoes.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/equipment/studio-horseshoes.webp) |
| `REF-H-saddle-current.jpg` | The current plain English saddle (the new one is a different, cavalry-pattern saddle) | [`public/images/equipment/studio-saddle.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/equipment/studio-saddle.webp) |
| `REF-I-stirrups-current.jpg` | The current brass-looking stirrups (the new ones are stainless steel) | [`public/images/equipment/studio-stirrups.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/equipment/studio-stirrups.webp) |
| `REF-J-portrait-backdrop-arbudh.jpg` | The warm stone-grey studio backdrop and light of the portrait series | [`public/images/fleet/portraits/arbudh.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/fleet/portraits/arbudh.webp) |
| `REF-K-shoorveer-current.jpg` | Shoorveer as he is now (same horse, but the blaze must be a full band) | [`public/images/fleet/portraits/shoorveer.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/fleet/portraits/shoorveer.webp) |
| `REF-L-pushkar-plate-1.jpg` | The hand of the Pushkar miniatures (palette, gold, paper) | [`public/images/pushkar/pushkar-01-fairground.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/pushkar/pushkar-01-fairground.webp) |
| `REF-M-pushkar-plate-5.jpg` | A second Pushkar plate, for the same hand | [`public/images/pushkar/pushkar-05-reading.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/images/pushkar/pushkar-05-reading.webp) |
| `REF-N-grey-horse-lantern.jpg` | Coat, silver bridle and lantern mood of the current grey Marwari (do not copy the pose) | [`public/media/legend-grey.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/legend-grey.webp) |
| `REF-O-formation-current.jpg` | Line composition only (do NOT copy its khaki riders) | [`public/media/curr-formation.webp`](https://github.com/blackstallion-org/blackstallion.academy/blob/main/public/media/curr-formation.webp) |

## The master prompt (paste this once)

```text
You are my art director and image maker for the Black Stallion Academy of Horsemanship, a school horse-riding academy in India. We will make 27 numbered shots in five chapters. Follow these working rules exactly.

WORKING RULES
1. Make exactly one image per reply, for the shot I name, at the aspect ratio given for it. Never combine shots in one image.
2. Under each image print the shot's file name on its own line (for example: peg-1-approach), then one short line saying which rule below you were least sure you met. Then stop and wait for me to type NEXT.
3. If I type REDO, make that same shot again and fix the fault I name.
4. At the start of each chapter, tell me which reference pictures to attach, then wait for me to attach them and type GO.
5. Inside a chapter keep the same people, horses, buildings, light and camera style from shot to shot.
6. Reference pictures show a style, a uniform or an anatomy only. Never copy their background, people or composition unless a shot says so.

RULES FOR EVERY IMAGE
Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology.
(Chapters and shots that are paintings say so; for those the photograph rules do not apply, but the no-text rule always does.)

Begin by replying only: "Ready. Chapter 1: please attach REF-A-uniform-standing, REF-B-uniform-mounted, REF-D-marwari-ears." Then wait.


=== CHAPTER 1 · THE PEG RUN · shots 1-4 ===
ATTACH FIRST: REF-A-uniform-standing, REF-B-uniform-mounted, REF-D-marwari-ears. Wait for GO.
SCENE (identical in every shot of this chapter): a school tent-pegging lane of packed light-brown sand in the early morning, a plain two-rail wooden fence behind it, neem and gulmohar trees, a low cream-painted school building with a red-brick band far in the background, soft sun from the left. The camera is low and side-on at the rider's chest height, with the rider and horse moving left to right across the frame. The same cadet (a boy of about 14 in the navy BSAH uniform and a black helmet with the strap fastened) rides the same black Marwari stallion with a small white star on the forehead and a plain brown saddle, ears curved inward like a lyre. The lance is a plain wooden lance about nine feet long with a small steel point and no pennant, held underarm in the right hand with the grip near the rear third. The peg is a small plain wooden peg only a few centimetres wide, standing in the sand. The gallop must look natural, with the legs gathered or extended as in a real gallop, never crossed or doubled.

SHOT 1 of 27 · Approach (0-60 m) · aspect 16:9 · file name: peg-1-approach
Shot: Approach. The horse is in a controlled, balanced gallop, the lance held upright against the right shoulder with its point toward the sky, the rider's eyes on the peg that stands in the sand ahead, toward the right side of the frame.

SHOT 2 of 27 · Align (60-90 m) · aspect 16:9 · file name: peg-2-align
Shot: Align. A few strides later than the Approach: the lance has come down in one smooth line and points at the peg on the sand ahead and a little below, the rider's seat still and the hand quiet, the horse running straight, sand lifting from the hooves.

SHOT 3 of 27 · Lift (the peg) · aspect 16:9 · file name: peg-3-lift
Shot: Lift. The instant the lance point has taken the peg: the peg sits on the lance tip, the lance low and level ahead, grains of sand falling from the peg, the horse's stride unbroken. The camera is slightly lower than in the other shots.

SHOT 4 of 27 · Carry (past the line) · aspect 16:9 · file name: peg-4-carry
Shot: Carry. The peg is carried high on the lance tip with the lance raised ahead, the rider upright and relaxed, the horse galloping past a plain white line painted across the sand with two small white cones beside it.

=== CHAPTER 2 · THE NIGHT STALL CAMERAS · shots 5-8 ===
ATTACH FIRST: REF-D-marwari-ears. Wait for GO.
SCENE (identical in every shot of this chapter): A real infrared night-vision CCTV still from a modest Indian school stable block: plastered brick walls, a corrugated metal roof on steel purlins, steel-pipe stall fronts, a concrete floor, straw bedding. Monochrome grey with no colour at all, grainy, a slightly wide-angle lens with a little edge distortion and soft infrared glare, dim and even. The horse is clearly readable. Absolutely no on-screen text, timestamps, camera labels, red dots or overlays (the website adds them). Keep the horse and the action away from the corners and the bottom edge of the frame. (This chapter's monochrome look overrides the true-colours rule.)

SHOT 5 of 27 · CAM 01 · Shoorveer · Stall 3 · resting · aspect 16:9 · file name: cctv-1-shoorveer
Camera 1 (Stall 3, resting): Shoorveer, a dark bay Marwari stallion with a white blaze, lies resting in deep straw in a 12 by 12 foot loose box, head down, ears turned inward. Seen from a high corner camera looking down diagonally into the box.

SHOT 6 of 27 · CAM 02 · Ranbanka · Arena · session · aspect 16:9 · file name: cctv-2-ranbanka
Camera 2 (Arena, session): Ranbanka, a chestnut-gold Kathiawari horse, is led at a walk around a sand school at night under four LED floodlights on poles by an instructor in a cap; a plain rail fence marks the edge of the school. Seen from a high pole-mounted camera, a wide view, the horse clear in the middle third of the frame.

SHOT 7 of 27 · CAM 03 · Zilzal · Stall 7 · resting · aspect 16:9 · file name: cctv-3-zilzal
Camera 3 (Stall 7, resting): Zilzal, a jet-black Marwari stallion, stands quietly in his loose box resting one hind leg, head low, eyes half closed, a stainless automatic waterer on the wall. Seen from a camera mounted above the stall door, looking straight in.

SHOT 8 of 27 · CAM 04 · Gajraj · Stall 1 · night feed · aspect 16:9 · file name: cctv-4-gajraj
Camera 4 (Stall 1, night feed): Gajraj, a dapple-grey Marwari stallion, eats from a swivel feed manger in his loose box during the night feed, a feed scoop on the ledge. Seen from a camera on the side wall, a straight side-on view.

=== CHAPTER 3 · THE SCHOOL STABLE · shots 9-10 ===
ATTACH FIRST: REF-D-marwari-ears. Wait for GO.
SCENE (identical in every shot of this chapter): An ordinary, affordable horse stable block on an Indian school campus, the kind a school can build on a modest budget. Plastered brick walls painted off-white on a low concrete plinth; one corrugated galvanised metal-sheet roof, plain and slightly weathered, with a roof extension that shades an 8 foot front corridor on slim steel-pipe columns; steel-pipe stall fronts with a plain wooden lower half-door; a smooth non-slip concrete floor with a shallow drain channel. No louvred clerestory, no designer poured concrete, no timber cladding, no stone, no luxury styling. Bright natural daylight.

SHOT 9 of 27 · The stable block, outside · aspect 16:9 · file name: stalls-1-row
Shot: the whole block. Six loose boxes in a row, seen from the end of the corridor at a slight angle; two bay Marwari horses look out over the half-doors; a water tap with a bucket, a few neem trees and the edge of a sand school behind, a low school building far back.

SHOT 10 of 27 · Inside one loose box · aspect 16:9 · file name: stalls-2-box
Shot: inside one 12 by 12 foot loose box, seen from just inside the door: the bare metal roof underside on steel purlins above, plastered brick walls, a swivel feed manger and a stainless automatic waterer on the wall, deep clean straw, a calm bay Marwari stallion looking toward the camera, daylight falling through the grilled front.

=== CHAPTER 4 · HELD ITEMS · shots 11-15 ===
ATTACH FIRST: REF-E-india-poster-current, REF-F-world-poster-current, REF-G-studio-set-horseshoes, REF-H-saddle-current, REF-I-stirrups-current, REF-J-portrait-backdrop-arbudh, REF-K-shoorveer-current, REF-D-marwari-ears. Wait for GO.

SHOT 11 of 27 · Horses of India · poster · aspect 16:9 · file name: poster-india-v3
(A painting.)
Indian miniature painting in the Rajput and Mughal manner: fine ink contours, opaque watercolour gouache, layered elevated perspective, painted textile patterns, restrained gold highlights, a palette of indigo, malachite green, vermilion, gold and ivory on aged paper. Key-art poster for 'Horses of India', one panorama that tells eight centuries: at the far left edge a sandstone hill fort with riders in Rajput dress on a desert road below it; in the middle a horse doctor of the Shalihotra tradition and his apprentice examining a chestnut horse on a green hill; Marwari horses with inward-curving ears grazing by a wide river; and large in the right-centre foreground a Jodhpur Lancer of 1918 in turban and lance, on a bay horse, leaping the river at full gallop. A night sky of deep indigo with a gold moon. Use the attached poster for painting style and palette only; do not copy its composition. Every horse anatomically complete (four legs, one head, two ears, a tail). The lower-left quarter stays calm and dark enough for a title. No banners, flags, war elephants, battle, text, lettering or border. Highest resolution available.

SHOT 12 of 27 · Horses of the World · poster · aspect 16:9 · file name: poster-world-v3
(A painting.)
Persian and Mughal manuscript painting manner: fine ink contours, opaque gouache, a lapis sky with a gold sun, layered elevated perspective. Key-art poster for 'Horses of the World', the horse beside every civilisation in one panorama: at the left a Greek headland with a small marble temple and a horseman on the shore; across the middle a camel-and-horse caravan on a silk road through desert dunes; at the upper right a palace with domes and minarets standing below snow mountains (a Persian palace, not an Indian fort); steppe riders beside felt yurts at the far right; and large in the right-centre foreground a running herd of horses of many coats led by a grey stallion at full stretch. Use the attached poster for style and palette only; do not copy its composition. Every horse anatomically complete. The lower-left quarter stays calm and dark enough for a title. No banners, flags, battle, text, lettering or border. Highest resolution available.

SHOT 13 of 27 · Cavalry saddle (carousel slide 1) · aspect 4:3 · file name: equipment-cavalry-saddle
A cavalry-pattern saddle on a wooden saddle stand: a raised studded cantle, a fur-lined sheepskin seat, canvas and hide panels, brass hardware, hand-stitched seams, polished but used. Studio still life on a warm parchment-and-leather backdrop, soft north-window light from the left, a little brass reflection, with the same camera height, backdrop and colour grade as the attached studio-set picture. Editorial documentary photograph, natural warm light, real material texture, shallow depth of field, warm ivory, chestnut and antique-gold tones, no CGI, no artificial glow.

SHOT 14 of 27 · Stainless stirrup irons (carousel slide 2) · aspect 4:3 · file name: equipment-stirrups-stainless
A pair of forged stainless-steel stirrup irons, cool silver not brass, with a 12 cm wide tread holding a black shock-absorbing rubber pad, hanging from chestnut leather stirrup leathers with the buckles in focus. Studio still life on a warm parchment-and-leather backdrop, soft north-window light from the left, a little brass reflection, with the same camera height, backdrop and colour grade as the attached studio-set picture. Editorial documentary photograph, natural warm light, real material texture, shallow depth of field, warm ivory, chestnut and antique-gold tones, no CGI, no artificial glow.

SHOT 15 of 27 · Shoorveer · full blaze · aspect 4:5 · file name: fleet-shoorveer-blaze
Editorial portrait photograph of a dark bay Marwari stallion with a full white blaze, a clear wide white band running from between the eyes all the way down the face to the muzzle (a full blaze, not a thin stripe), in three-quarter profile, characteristic gracefully curving inward ear tips, arched neck, natural glossy coat with fine individual hairs and subtle skin texture, calm attentive expression. Shot on an 85mm lens, soft natural studio key light, clean muted neutral background with no props or clutter, authentic documentary equestrian photography, realistic lighting, not CGI, not 3D render, not oversmoothed. Background: one seamless studio paper in a muted warm stone grey, evenly lit, identical to the attached backdrop picture; head, neck and chest framed in a 4:5 portrait crop, the horse's eye on the upper third.

=== CHAPTER 5 · OTHER SESSIONS' PICTURES · shots 16-27 ===
ATTACH FIRST: REF-A-uniform-standing, REF-B-uniform-mounted, REF-D-marwari-ears, REF-L-pushkar-plate-1, REF-M-pushkar-plate-5. Wait for GO.
PART A, shots 16 and 17: photographs (rules above apply).

SHOT 16 of 27 · Hair Whorls (lore plate II) · aspect 4:5 · file name: lore-whorls
A dapple-grey Marwari stallion standing in a lantern-lit sandstone stable, three-quarter view, neck gently turned toward the camera so a long, clear hair whorl running down the crest and side of the neck is plainly visible in the dappled coat, the swirl of hair catching the light. Lyre-shaped ears curling inward to nearly touch, a dark liquid eye, a traditional silver bridle with small bells at the cheekpieces. Warm low lantern light from the left, soft shadows on carved sandstone walls and an arched doorway, a little straw on the floor, calm and dignified. Vertical 4:5 composition with the head and neck in the upper two thirds and room below. No rider, no people, no other horses.

SHOT 17 of 27 · Formation (four cadets, knee to knee) · aspect 4:5 · file name: curr-formation-v2
Four young BSAH cadets riding bay and black Marwari horses knee to knee in a perfectly straight line across a sand arena at golden hour, seen from a low front three-quarter angle, one clear rider-length between each pair of horses' heads, all four looking straight ahead with quiet hands and upright backs, matching rhythm, hooves lifting together, low dust drifting at ground level, the horses' lyre-shaped ears turned forward, a pink sandstone arena wall and a warm sky behind. Each cadet is an Indian boy or girl aged 11 to 15 in the navy BSAH riding uniform with a black helmet and the strap fastened. Vertical 4:5 composition, all four riders fully in frame.

PART B, shots 18 to 27: PAINTINGS. Switch style for these ten and keep one hand across all of them (the attached Pushkar plates show it). STYLE FOR EVERY ONE: An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. The photograph rules above do not apply to Part B; the no-text rule does; no temples, idols, ghats or religious figures.

SHOT 18 of 27 · Pushkar · The road in · aspect 16:9 · file name: pushkar-06-road-in
The road in: a long caravan of camels and Marwari horses led by herders in bright turbans crosses open sand toward the town of Pushkar, the low Aravalli ridge behind, dust gold in the afternoon light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 19 of 27 · Pushkar · Making camp · aspect 4:3 · file name: pushkar-07-camp
Making camp at the fair: herders pitch a striped cloth tent on the sand, a boy tethers two Marwari horses to pegs, a woman tends a small cooking fire, camels resting behind, dusk. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 20 of 27 · Pushkar · Dawn grooming · aspect 4:3 · file name: pushkar-08-grooming
Dawn grooming at the fair: a groom washes and brushes a grey Marwari stallion beside a stone water trough, water bright on its coat, other horses waiting at their pegs in the soft early light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 21 of 27 · Pushkar · Dressing the horse · aspect 4:3 · file name: pushkar-09-dressing
Dressing the horse for the fair: two men fit an embroidered saddle cloth, silver ornaments and a tasselled red bridle on a bay Marwari, more trappings laid out on a carpet beside them. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 22 of 27 · Pushkar · The ears · aspect 1:1 · file name: pushkar-10-ears
A close study of a black Marwari stallion's head in profile against a plain gold ground, the inward-curving ear tips almost touching, a decorated headstall, the eye calm and alert. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 23 of 27 · Pushkar · The trial · aspect 4:3 · file name: pushkar-11-trial
The trial: a handler leads a chestnut Marwari out at a brisk trot along a sand lane between tents while a buyer in a white turban and his son watch closely from the side. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 24 of 27 · Pushkar · The bargain · aspect 4:3 · file name: pushkar-12-bargain
The bargain: a breeder and a buyer sit facing each other on a patterned carpet under a cloth awning, their hands clasped to seal the deal, the bay Marwari standing behind them; no money shown. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 25 of 27 · Pushkar · The farrier · aspect 4:3 · file name: pushkar-13-farrier
The farrier at the fair: a farrier crouches to fit a shoe to a horse's hind hoof on a small anvil, a boy holds the halter of the patient Marwari, tools laid on a cloth beside him. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 26 of 27 · Pushkar · The judging · aspect 16:9 · file name: pushkar-14-judging
The judging: decorated Marwari horses are presented one by one in an open sand ring before a row of seated judges under an awning, spectators standing along the rope around the ring. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

SHOT 27 of 27 · Pushkar · Night camp · aspect 4:3 · file name: pushkar-15-night
Night camp at the fair: lanterns glow among the tents, Marwari horses rest at their pegs, a herder sits by a small fire under a sky full of stars, a camel asleep nearby. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked.

After shot 27, reply only: "All 27 done."
```

## Index

| # | Shot | Aspect | File name | Website section |
|---|---|---|---|---|
| 01 | Approach (0-60 m) | 16:9 | `peg-1-approach.png` | /tournaments · The Circuit, step 01 Approach |
| 02 | Align (60-90 m) | 16:9 | `peg-2-align.png` | /tournaments · The Circuit, step 02 Align |
| 03 | Lift (the peg) | 16:9 | `peg-3-lift.png` | /tournaments · The Circuit, step 03 Lift |
| 04 | Carry (past the line) | 16:9 | `peg-4-carry.png` | /tournaments · The Circuit, step 04 Carry |
| 05 | CAM 01 · Shoorveer · Stall 3 · resting | 16:9 | `cctv-1-shoorveer.png` | /fleet · On camera, all night, tile CAM 01 |
| 06 | CAM 02 · Ranbanka · Arena · session | 16:9 | `cctv-2-ranbanka.png` | /fleet · On camera, all night, tile CAM 02 |
| 07 | CAM 03 · Zilzal · Stall 7 · resting | 16:9 | `cctv-3-zilzal.png` | /fleet · On camera, all night, tile CAM 03 |
| 08 | CAM 04 · Gajraj · Stall 1 · night feed | 16:9 | `cctv-4-gajraj.png` | /fleet · On camera, all night, tile CAM 04 |
| 09 | The stable block, outside | 16:9 | `stalls-1-row.png` | /schools · Chapter 13, "Biometric Equine Stalls" plate 4 and the 6-stall section |
| 10 | Inside one loose box | 16:9 | `stalls-2-box.png` | /schools · 6-stall section, second picture (the interior) |
| 11 | Horses of India · poster | 16:9 | `poster-india-v3.png` | /history/india opening poster and its card on the Chapters hub |
| 12 | Horses of the World · poster | 16:9 | `poster-world-v3.png` | /history/world opening poster and its card on the Chapters hub |
| 13 | Cavalry saddle (carousel slide 1) | 4:3 | `equipment-cavalry-saddle.png` | /equipment · hero carousel slide 1 "Cavalry Saddle" |
| 14 | Stainless stirrup irons (carousel slide 2) | 4:3 | `equipment-stirrups-stainless.png` | /equipment · hero carousel slide 2 "Stirrup Iron & Pad" and the Chestnut tile |
| 15 | Shoorveer · full blaze | 4:5 | `fleet-shoorveer-blaze.png` | /fleet · registry row and Shoorveer's studbook page |
| 16 | Hair Whorls (lore plate II) | 4:5 | `lore-whorls.png` | /journal · The Traditional Lore, plate II "Hair Whorls" |
| 17 | Formation (four cadets, knee to knee) | 4:5 | `curr-formation-v2.png` | /curriculum (Formation card and scene), /tent-pegging ("Riding a straight line together") and /safety |
| 18 | Pushkar · The road in | 16:9 | `pushkar-06-road-in.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 19 | Pushkar · Making camp | 4:3 | `pushkar-07-camp.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 20 | Pushkar · Dawn grooming | 4:3 | `pushkar-08-grooming.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 21 | Pushkar · Dressing the horse | 4:3 | `pushkar-09-dressing.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 22 | Pushkar · The ears | 1:1 | `pushkar-10-ears.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 23 | Pushkar · The trial | 4:3 | `pushkar-11-trial.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 24 | Pushkar · The bargain | 4:3 | `pushkar-12-bargain.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 25 | Pushkar · The farrier | 4:3 | `pushkar-13-farrier.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 26 | Pushkar · The judging | 16:9 | `pushkar-14-judging.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |
| 27 | Pushkar · Night camp | 4:3 | `pushkar-15-night.png` | /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page) |

## Shot cards (each prompt also works on its own)


---

### Chapter 1 · The peg run (/tournaments)

#### 01 · Approach (0-60 m)

- **Client requirement:** Owner's laptop photo, 2 Dec 2026: the four peg-run pictures are not one run (Lift is another scene) and the horses' legs and lance grips are wrong. Step copy: "The horse settles into the gallop down the lane. The lance stays upright at the shoulder; the eyes find the peg and do not leave it."
- **Website section:** /tournaments · The Circuit, step 01 Approach (`pegApproach`)
- **Aspect ratio:** 16:9 · **File name:** `peg-1-approach.png` · **Ships as:** `public/media/peg-run-approach.webp` (+ `.avif`)
- **Attach:** `REF-A-uniform-standing.jpg`, `REF-B-uniform-mounted.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** same cadet, horse, arena and light as shots 2 to 4; natural gallop: legs gathered or extended, none crossed or doubled; lance held underarm, upright at the shoulder, no pennant; rider moving left to right, peg visible ahead in the sand.

```text
The same scene in every shot of this set: a school tent-pegging lane of packed light-brown sand in the early morning, a plain two-rail wooden fence behind it, neem and gulmohar trees, a low cream-painted school building with a red-brick band far in the background, soft sun from the left. The camera is low and side-on at the rider's chest height, with the rider and horse moving left to right across the frame. The same cadet (a boy of about 14 in the navy BSAH uniform and a black helmet with the strap fastened) rides the same black Marwari stallion with a small white star on the forehead and a plain brown saddle, ears curved inward like a lyre. The lance is a plain wooden lance about nine feet long with a small steel point and no pennant, held underarm in the right hand with the grip near the rear third. The peg is a small plain wooden peg only a few centimetres wide, standing in the sand. The gallop must look natural, with the legs gathered or extended as in a real gallop, never crossed or doubled. Shot: Approach. The horse is in a controlled, balanced gallop, the lance held upright against the right shoulder with its point toward the sky, the rider's eyes on the peg that stands in the sand ahead, toward the right side of the frame. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 02 · Align (60-90 m)

- **Client requirement:** Same photo. Step copy: "The lance comes down in one smooth arc and points at the peg. Seat still, hand quiet, horse straight."
- **Website section:** /tournaments · The Circuit, step 02 Align (`pegAlign`)
- **Aspect ratio:** 16:9 · **File name:** `peg-2-align.png` · **Ships as:** `public/media/peg-run-align.webp` (+ `.avif`)
- **Attach:** `REF-A-uniform-standing.jpg`, `REF-B-uniform-mounted.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** identical scene and rider to shot 1; lance lowered in one line pointing at the peg; horse running straight, natural legs.

```text
The same scene in every shot of this set: a school tent-pegging lane of packed light-brown sand in the early morning, a plain two-rail wooden fence behind it, neem and gulmohar trees, a low cream-painted school building with a red-brick band far in the background, soft sun from the left. The camera is low and side-on at the rider's chest height, with the rider and horse moving left to right across the frame. The same cadet (a boy of about 14 in the navy BSAH uniform and a black helmet with the strap fastened) rides the same black Marwari stallion with a small white star on the forehead and a plain brown saddle, ears curved inward like a lyre. The lance is a plain wooden lance about nine feet long with a small steel point and no pennant, held underarm in the right hand with the grip near the rear third. The peg is a small plain wooden peg only a few centimetres wide, standing in the sand. The gallop must look natural, with the legs gathered or extended as in a real gallop, never crossed or doubled. Shot: Align. A few strides later than the Approach: the lance has come down in one smooth line and points at the peg on the sand ahead and a little below, the rider's seat still and the hand quiet, the horse running straight, sand lifting from the hooves. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 03 · Lift (the peg)

- **Client requirement:** Same photo. Step copy: "At the gallop the point meets a peg only a few centimetres wide. The rider aims; the horse's speed does the lifting." The current Lift is a bay horse, white shirt and a grandstand: a different scene.
- **Website section:** /tournaments · The Circuit, step 03 Lift (`pegLift`), also the /about ribbon frame F.05
- **Aspect ratio:** 16:9 · **File name:** `peg-3-lift.png` · **Ships as:** `public/media/peg-run-lift.webp` (+ `.avif`)
- **Attach:** `REF-A-uniform-standing.jpg`, `REF-B-uniform-mounted.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the SAME black stallion and navy-uniform cadet (not a bay horse, not a white shirt); the peg is on the lance tip, sand falling from it; same lane, fence, trees and light as the other three.

```text
The same scene in every shot of this set: a school tent-pegging lane of packed light-brown sand in the early morning, a plain two-rail wooden fence behind it, neem and gulmohar trees, a low cream-painted school building with a red-brick band far in the background, soft sun from the left. The camera is low and side-on at the rider's chest height, with the rider and horse moving left to right across the frame. The same cadet (a boy of about 14 in the navy BSAH uniform and a black helmet with the strap fastened) rides the same black Marwari stallion with a small white star on the forehead and a plain brown saddle, ears curved inward like a lyre. The lance is a plain wooden lance about nine feet long with a small steel point and no pennant, held underarm in the right hand with the grip near the rear third. The peg is a small plain wooden peg only a few centimetres wide, standing in the sand. The gallop must look natural, with the legs gathered or extended as in a real gallop, never crossed or doubled. Shot: Lift. The instant the lance point has taken the peg: the peg sits on the lance tip, the lance low and level ahead, grains of sand falling from the peg, the horse's stride unbroken. The camera is slightly lower than in the other shots. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 04 · Carry (past the line)

- **Client requirement:** Same photo. Step copy: "Carry the peg on the lance well past the peg for full points. Drop it early and the score drops with it."
- **Website section:** /tournaments · The Circuit, step 04 Carry (`pegCarry`)
- **Aspect ratio:** 16:9 · **File name:** `peg-4-carry.png` · **Ships as:** `public/media/peg-run-carry.webp` (+ `.avif`)
- **Attach:** `REF-A-uniform-standing.jpg`, `REF-B-uniform-mounted.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** peg carried high on the lance tip; a plain white line on the sand and two small cones, no lettering; same rider, horse and arena as the other three.

```text
The same scene in every shot of this set: a school tent-pegging lane of packed light-brown sand in the early morning, a plain two-rail wooden fence behind it, neem and gulmohar trees, a low cream-painted school building with a red-brick band far in the background, soft sun from the left. The camera is low and side-on at the rider's chest height, with the rider and horse moving left to right across the frame. The same cadet (a boy of about 14 in the navy BSAH uniform and a black helmet with the strap fastened) rides the same black Marwari stallion with a small white star on the forehead and a plain brown saddle, ears curved inward like a lyre. The lance is a plain wooden lance about nine feet long with a small steel point and no pennant, held underarm in the right hand with the grip near the rear third. The peg is a small plain wooden peg only a few centimetres wide, standing in the sand. The gallop must look natural, with the legs gathered or extended as in a real gallop, never crossed or doubled. Shot: Carry. The peg is carried high on the lance tip with the lance raised ahead, the rider upright and relaxed, the horse galloping past a plain white line painted across the sand with two small white cones beside it. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```


---

### Chapter 2 · The night stall cameras (/fleet)

#### 05 · CAM 01 · Shoorveer · Stall 3 · resting

- **Client requirement:** Owner's laptop photo, 2 Dec 2026: all four tiles show the same picture of a horse lying down; the owner wants four different camera positions.
- **Website section:** /fleet · On camera, all night, tile CAM 01 (`feeds[0]` in `lib/content/fleet.ts`)
- **Aspect ratio:** 16:9 · **File name:** `cctv-1-shoorveer.png` · **Ships as:** `public/media/cctv-1-shoorveer.webp` (+ `.avif`)
- **Attach:** `REF-D-marwari-ears.jpg`
- **Reject if not:** monochrome grey, no colour, no text or timestamp; a dark bay horse with a white blaze, lying down, in a simple brick box with a metal roof; horse away from the corners.

```text
A real infrared night-vision CCTV still from a modest Indian school stable block: plastered brick walls, a corrugated metal roof on steel purlins, steel-pipe stall fronts, a concrete floor, straw bedding. Monochrome grey with no colour at all, grainy, a slightly wide-angle lens with a little edge distortion and soft infrared glare, dim and even. The horse is clearly readable. Absolutely no on-screen text, timestamps, camera labels, red dots or overlays (the website adds them). Keep the horse and the action away from the corners and the bottom edge of the frame. (This chapter's monochrome look overrides the true-colours rule.) Camera 1 (Stall 3, resting): Shoorveer, a dark bay Marwari stallion with a white blaze, lies resting in deep straw in a 12 by 12 foot loose box, head down, ears turned inward. Seen from a high corner camera looking down diagonally into the box. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 06 · CAM 02 · Ranbanka · Arena · session

- **Client requirement:** Same photo.
- **Website section:** /fleet · On camera, all night, tile CAM 02 (`feeds[1]`)
- **Aspect ratio:** 16:9 · **File name:** `cctv-2-ranbanka.png` · **Ships as:** `public/media/cctv-2-ranbanka.webp` (+ `.avif`)
- **Attach:** `REF-D-marwari-ears.jpg`
- **Reject if not:** a different view from camera 1: a wide arena view, not a stall; chestnut horse led at a walk, four LED floodlights on poles; no text.

```text
A real infrared night-vision CCTV still from a modest Indian school stable block: plastered brick walls, a corrugated metal roof on steel purlins, steel-pipe stall fronts, a concrete floor, straw bedding. Monochrome grey with no colour at all, grainy, a slightly wide-angle lens with a little edge distortion and soft infrared glare, dim and even. The horse is clearly readable. Absolutely no on-screen text, timestamps, camera labels, red dots or overlays (the website adds them). Keep the horse and the action away from the corners and the bottom edge of the frame. (This chapter's monochrome look overrides the true-colours rule.) Camera 2 (Arena, session): Ranbanka, a chestnut-gold Kathiawari horse, is led at a walk around a sand school at night under four LED floodlights on poles by an instructor in a cap; a plain rail fence marks the edge of the school. Seen from a high pole-mounted camera, a wide view, the horse clear in the middle third of the frame. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 07 · CAM 03 · Zilzal · Stall 7 · resting

- **Client requirement:** Same photo.
- **Website section:** /fleet · On camera, all night, tile CAM 03 (`feeds[2]`)
- **Aspect ratio:** 16:9 · **File name:** `cctv-3-zilzal.png` · **Ships as:** `public/media/cctv-3-zilzal.webp` (+ `.avif`)
- **Attach:** `REF-D-marwari-ears.jpg`
- **Reject if not:** straight-on view through the stall door, horse standing; black horse readable against dark straw; no text.

```text
A real infrared night-vision CCTV still from a modest Indian school stable block: plastered brick walls, a corrugated metal roof on steel purlins, steel-pipe stall fronts, a concrete floor, straw bedding. Monochrome grey with no colour at all, grainy, a slightly wide-angle lens with a little edge distortion and soft infrared glare, dim and even. The horse is clearly readable. Absolutely no on-screen text, timestamps, camera labels, red dots or overlays (the website adds them). Keep the horse and the action away from the corners and the bottom edge of the frame. (This chapter's monochrome look overrides the true-colours rule.) Camera 3 (Stall 7, resting): Zilzal, a jet-black Marwari stallion, stands quietly in his loose box resting one hind leg, head low, eyes half closed, a stainless automatic waterer on the wall. Seen from a camera mounted above the stall door, looking straight in. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 08 · CAM 04 · Gajraj · Stall 1 · night feed

- **Client requirement:** Same photo.
- **Website section:** /fleet · On camera, all night, tile CAM 04 (`feeds[3]`)
- **Aspect ratio:** 16:9 · **File name:** `cctv-4-gajraj.png` · **Ships as:** `public/media/cctv-4-gajraj.webp` (+ `.avif`)
- **Attach:** `REF-D-marwari-ears.jpg`
- **Reject if not:** straight side-on view, horse eating at a manger; dapple-grey coat shows as light grey with darker dapples; no text.

```text
A real infrared night-vision CCTV still from a modest Indian school stable block: plastered brick walls, a corrugated metal roof on steel purlins, steel-pipe stall fronts, a concrete floor, straw bedding. Monochrome grey with no colour at all, grainy, a slightly wide-angle lens with a little edge distortion and soft infrared glare, dim and even. The horse is clearly readable. Absolutely no on-screen text, timestamps, camera labels, red dots or overlays (the website adds them). Keep the horse and the action away from the corners and the bottom edge of the frame. (This chapter's monochrome look overrides the true-colours rule.) Camera 4 (Stall 1, night feed): Gajraj, a dapple-grey Marwari stallion, eats from a swivel feed manger in his loose box during the night feed, a feed scoop on the ledge. Seen from a camera on the side wall, a straight side-on view. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```


---

### Chapter 3 · The school stable (/schools)

#### 09 · The stable block, outside

- **Client requirement:** Owner's laptop photo, 2 Dec 2026: the stall picture is too expensive to build. Owner: normal, a little realistic India, metal-top roof. The page's own specification: six 12 x 12 ft loose boxes, 8 ft shaded corridor, non-slip floor, insulated roofing, swivel mangers, automatic waterers; baseline Rs 8.5 to 11.5 lakhs.
- **Website section:** /schools · Chapter 13, "Biometric Equine Stalls" plate 4 and the 6-stall section (`schoolStables`)
- **Aspect ratio:** 16:9 · **File name:** `stalls-1-row.png` · **Ships as:** `public/media/school-stable-row.webp` (+ `.avif`)
- **Attach:** `REF-D-marwari-ears.jpg`
- **Reject if not:** metal-sheet roof, plastered brick, steel-pipe fronts: no louvres, no designer concrete, no timber cladding; six boxes in a row, a shaded corridor; ears lyre-shaped, no text.

```text
An ordinary, affordable horse stable block on an Indian school campus, the kind a school can build on a modest budget. Plastered brick walls painted off-white on a low concrete plinth; one corrugated galvanised metal-sheet roof, plain and slightly weathered, with a roof extension that shades an 8 foot front corridor on slim steel-pipe columns; steel-pipe stall fronts with a plain wooden lower half-door; a smooth non-slip concrete floor with a shallow drain channel. No louvred clerestory, no designer poured concrete, no timber cladding, no stone, no luxury styling. Bright natural daylight. Shot: the whole block. Six loose boxes in a row, seen from the end of the corridor at a slight angle; two bay Marwari horses look out over the half-doors; a water tap with a bucket, a few neem trees and the edge of a sand school behind, a low school building far back. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 10 · Inside one loose box

- **Client requirement:** Same photo and specification.
- **Website section:** /schools · 6-stall section, second picture (the interior)
- **Aspect ratio:** 16:9 · **File name:** `stalls-2-box.png` · **Ships as:** `public/media/school-stable-box.webp` (+ `.avif`)
- **Attach:** `REF-D-marwari-ears.jpg`
- **Reject if not:** bare metal roof underside on steel purlins; swivel manger and stainless automatic waterer on the wall; same building style as shot 9.

```text
An ordinary, affordable horse stable block on an Indian school campus, the kind a school can build on a modest budget. Plastered brick walls painted off-white on a low concrete plinth; one corrugated galvanised metal-sheet roof, plain and slightly weathered, with a roof extension that shades an 8 foot front corridor on slim steel-pipe columns; steel-pipe stall fronts with a plain wooden lower half-door; a smooth non-slip concrete floor with a shallow drain channel. No louvred clerestory, no designer poured concrete, no timber cladding, no stone, no luxury styling. Bright natural daylight. Shot: inside one 12 by 12 foot loose box, seen from just inside the door: the bare metal roof underside on steel purlins above, plastered brick walls, a swivel feed manger and a stainless automatic waterer on the wall, deep clean straw, a calm bay Marwari stallion looking toward the camera, daylight falling through the grilled front. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```


---

### Chapter 4 · Held items

#### 11 · Horses of India · poster

- **Client requirement:** No client PDF. Held: the 1 Dec Gemini poster was 1376 px wide and almost identical to the current one. This one must be larger (ask for the highest resolution) and clearly different in composition.
- **Website section:** /history/india opening poster and its card on the Chapters hub (`lib/content/chapters.ts`)
- **Aspect ratio:** 16:9 · **File name:** `poster-india-v3.png` · **Ships as:** `output/gemini/guide-only/poster-india-v3.webp` (a guide-only path: the delivered picture is already live under its own name) (+ `.avif`)
- **Attach:** `REF-E-india-poster-current.jpg`
- **Reject if not:** clearly different composition from the attached poster; lower-left quarter calm and dark for a title; no banners, war elephants, battle, text or border; every horse complete.

```text
Indian miniature painting in the Rajput and Mughal manner: fine ink contours, opaque watercolour gouache, layered elevated perspective, painted textile patterns, restrained gold highlights, a palette of indigo, malachite green, vermilion, gold and ivory on aged paper. Key-art poster for 'Horses of India', one panorama that tells eight centuries: at the far left edge a sandstone hill fort with riders in Rajput dress on a desert road below it; in the middle a horse doctor of the Shalihotra tradition and his apprentice examining a chestnut horse on a green hill; Marwari horses with inward-curving ears grazing by a wide river; and large in the right-centre foreground a Jodhpur Lancer of 1918 in turban and lance, on a bay horse, leaping the river at full gallop. A night sky of deep indigo with a gold moon. Use the attached poster for painting style and palette only; do not copy its composition. Every horse anatomically complete (four legs, one head, two ears, a tail). The lower-left quarter stays calm and dark enough for a title. No banners, flags, war elephants, battle, text, lettering or border. Highest resolution available. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 12 · Horses of the World · poster

- **Client requirement:** No client PDF. Held: the 1 Dec version put an Indian fort where a palace under snow mountains was asked, and was 1376 px wide.
- **Website section:** /history/world opening poster and its card on the Chapters hub
- **Aspect ratio:** 16:9 · **File name:** `poster-world-v3.png` · **Ships as:** `output/gemini/guide-only/poster-world-v3.webp` (a guide-only path: the delivered picture is already live under its own name) (+ `.avif`)
- **Attach:** `REF-F-world-poster-current.jpg`
- **Reject if not:** a Persian-style palace with domes and minarets below snow mountains, NOT an Indian fort; lower-left quarter calm for a title; no banners, battle, text or border.

```text
Persian and Mughal manuscript painting manner: fine ink contours, opaque gouache, a lapis sky with a gold sun, layered elevated perspective. Key-art poster for 'Horses of the World', the horse beside every civilisation in one panorama: at the left a Greek headland with a small marble temple and a horseman on the shore; across the middle a camel-and-horse caravan on a silk road through desert dunes; at the upper right a palace with domes and minarets standing below snow mountains (a Persian palace, not an Indian fort); steppe riders beside felt yurts at the far right; and large in the right-centre foreground a running herd of horses of many coats led by a grey stallion at full stretch. Use the attached poster for style and palette only; do not copy its composition. Every horse anatomically complete. The lower-left quarter stays calm and dark enough for a title. No banners, flags, battle, text, lettering or border. Highest resolution available. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 13 · Cavalry saddle (carousel slide 1)

- **Client requirement:** The slide copy reads: "Studded cantle · fur-lined seat · brass hardware", badge "CANVAS & HIDE", "Cavalry-style saddle with a raised cantle for rider support on long patrols and mounted drills." The current studio saddle is a plain English saddle.
- **Website section:** /equipment · hero carousel slide 1 "Cavalry Saddle" (`EQUIPMENT_SLIDES`) and the Leather tile
- **Aspect ratio:** 4:3 · **File name:** `equipment-cavalry-saddle.png` · **Ships as:** `public/images/equipment/studio-cavalry-saddle.webp` (+ `.avif`)
- **Attach:** `REF-G-studio-set-horseshoes.jpg`, `REF-H-saddle-current.jpg`
- **Reject if not:** raised studded cantle, fur-lined (sheepskin) seat, canvas and hide panels, brass hardware; same backdrop and light as the horseshoe picture; no text or maker's mark.

```text
A cavalry-pattern saddle on a wooden saddle stand: a raised studded cantle, a fur-lined sheepskin seat, canvas and hide panels, brass hardware, hand-stitched seams, polished but used. Studio still life on a warm parchment-and-leather backdrop, soft north-window light from the left, a little brass reflection, with the same camera height, backdrop and colour grade as the attached studio-set picture. Editorial documentary photograph, natural warm light, real material texture, shallow depth of field, warm ivory, chestnut and antique-gold tones, no CGI, no artificial glow. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 14 · Stainless stirrup irons (carousel slide 2)

- **Client requirement:** The slide copy reads: badge "STAINLESS STEEL", "Forged stainless iron · 12 cm tread · shock absorption pad". The current picture shows brass-looking irons.
- **Website section:** /equipment · hero carousel slide 2 "Stirrup Iron & Pad" and the Chestnut tile
- **Aspect ratio:** 4:3 · **File name:** `equipment-stirrups-stainless.png` · **Ships as:** `public/images/equipment/studio-stirrups-stainless.webp` (+ `.avif`)
- **Attach:** `REF-G-studio-set-horseshoes.jpg`, `REF-I-stirrups-current.jpg`
- **Reject if not:** cool silver stainless steel, not brass; a visible black shock-absorbing pad in the tread; same backdrop and light as the horseshoe picture; no text.

```text
A pair of forged stainless-steel stirrup irons, cool silver not brass, with a 12 cm wide tread holding a black shock-absorbing rubber pad, hanging from chestnut leather stirrup leathers with the buckles in focus. Studio still life on a warm parchment-and-leather backdrop, soft north-window light from the left, a little brass reflection, with the same camera height, backdrop and colour grade as the attached studio-set picture. Editorial documentary photograph, natural warm light, real material texture, shallow depth of field, warm ivory, chestnut and antique-gold tones, no CGI, no artificial glow. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 15 · Shoorveer · full blaze

- **Client requirement:** Chapter 14 roster: Shoorveer, The Fearless, Marwari, Dark Bay, Blaze. The accepted portrait shows a narrow stripe, not a full blaze.
- **Website section:** /fleet · registry row and Shoorveer's studbook page (`fleetPortraits`)
- **Aspect ratio:** 4:5 · **File name:** `fleet-shoorveer-blaze.png` · **Ships as:** `public/images/fleet/portraits/shoorveer-blaze.webp` (+ `.avif`)
- **Attach:** `REF-J-portrait-backdrop-arbudh.jpg`, `REF-K-shoorveer-current.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** a full white blaze: a clear, wide band from between the eyes to the muzzle; same warm stone-grey backdrop as the other eleven portraits; both ears visible and lyre-shaped.

```text
Editorial portrait photograph of a dark bay Marwari stallion with a full white blaze, a clear wide white band running from between the eyes all the way down the face to the muzzle (a full blaze, not a thin stripe), in three-quarter profile, characteristic gracefully curving inward ear tips, arched neck, natural glossy coat with fine individual hairs and subtle skin texture, calm attentive expression. Shot on an 85mm lens, soft natural studio key light, clean muted neutral background with no props or clutter, authentic documentary equestrian photography, realistic lighting, not CGI, not 3D render, not oversmoothed. Background: one seamless studio paper in a muted warm stone grey, evenly lit, identical to the attached backdrop picture; head, neck and chest framed in a 4:5 portrait crop, the horse's eye on the upper third. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:5, high resolution.
```


---

### Chapter 5 · The other sessions' pictures

#### 16 · Hair Whorls (lore plate II)

- **Client requirement:** Owner's request to the session "Map and plan tasks" (2 Dec 2026: replace the separate Hair Whorls image, give a Gemini prompt) and its approved plan item 17. That session had not yet written its own prompt; **this prompt is reconstructed from its plan** (prefer its text if it appears in `docs/IMAGE_PROMPTS_2026-12-02.md` on its branch).
- **Website section:** /journal · The Traditional Lore, plate II "Hair Whorls" (new key `loreWhorls`; shown only once the file exists, `legendGrey` stays elsewhere)
- **Aspect ratio:** 4:5 · **File name:** `lore-whorls.png` · **Ships as:** `public/media/lore-whorls.webp` (+ `.avif`)
- **Attach:** `REF-N-grey-horse-lantern.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the hair whorl down the neck is clearly visible in the coat (not a scar, mane or tack line); dapple-grey coat, lyre-shaped ears; one horse, no people; silver bridle with small bells, not gold or modern nylon.

```text
A dapple-grey Marwari stallion standing in a lantern-lit sandstone stable, three-quarter view, neck gently turned toward the camera so a long, clear hair whorl running down the crest and side of the neck is plainly visible in the dappled coat, the swirl of hair catching the light. Lyre-shaped ears curling inward to nearly touch, a dark liquid eye, a traditional silver bridle with small bells at the cheekpieces. Warm low lantern light from the left, soft shadows on carved sandstone walls and an arched doorway, a little straw on the floor, calm and dignified. Vertical 4:5 composition with the head and neck in the upper two thirds and room below. No rider, no people, no other horses. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:5, high resolution.
```

#### 17 · Formation (four cadets, knee to knee)

- **Client requirement:** Owner's request to the session "Map and plan tasks" (2 Dec 2026): the "04 Formation" photo shows riders in khaki police-style uniforms and must be replaced; plan item 17. **Reconstructed from that plan**; the uniform is the BSAH navy uniform the 30 Nov pack and the live site use.
- **Website section:** /curriculum (Formation card and scene), /tent-pegging ("Riding a straight line together") and /safety (`currFormation`)
- **Aspect ratio:** 4:5 · **File name:** `curr-formation-v2.png` · **Ships as:** `output/gemini/guide-only/curr-formation-v2.webp` (a guide-only path: the delivered picture is already live under its own name) (+ `.avif`)
- **Attach:** `REF-A-uniform-standing.jpg`, `REF-B-uniform-mounted.jpg`, `REF-D-marwari-ears.jpg`, `REF-O-formation-current.jpg`
- **Reject if not:** exactly four riders, all fully in frame, in a straight knee-to-knee line; navy jackets with brass buttons, cream breeches, black helmets with straps fastened: no khaki, olive or police look; all four cadets look 11 to 15 years old; bay and black Marwaris with lyre-shaped ears.

```text
Four young BSAH cadets riding bay and black Marwari horses knee to knee in a perfectly straight line across a sand arena at golden hour, seen from a low front three-quarter angle, one clear rider-length between each pair of horses' heads, all four looking straight ahead with quiet hands and upright backs, matching rhythm, hooves lifting together, low dust drifting at ground level, the horses' lyre-shaped ears turned forward, a pink sandstone arena wall and a warm sky behind. Each cadet is an Indian boy or girl aged 11 to 15 in the navy BSAH riding uniform with a black helmet and the strap fastened. Vertical 4:5 composition, all four riders fully in frame. Realistic documentary photograph with natural Indian light; ordinary, lived-in and affordable, never luxury, glossy or CGI; true colours and fine film grain. No text, lettering, numbers, logos, signage or watermark anywhere, including on walls, screens and tack. People are Indian cadets aged 11 to 15 in the BSAH riding uniform: a fitted navy riding jacket with gold braid and brass buttons, cream breeches, tall black boots, and a black riding helmet with the chin strap fastened whenever mounted. Marwari horses have ears that curve inward at the tips until they nearly touch, like a lyre; never straight, never hooked. Every horse has four legs with proper hooves, one head and two ears; every person has five fingers on each hand and natural proportions. No flags, banners, temples, idols, war elephants or mythology. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:5, high resolution.
```

#### 18 · Pushkar · The road in

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 16:9 · **File name:** `pushkar-06-road-in.png` · **Ships as:** `public/images/pushkar/pushkar-06-road-in.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
The road in: a long caravan of camels and Marwari horses led by herders in bright turbans crosses open sand toward the town of Pushkar, the low Aravalli ridge behind, dust gold in the afternoon light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 19 · Pushkar · Making camp

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 4:3 · **File name:** `pushkar-07-camp.png` · **Ships as:** `public/images/pushkar/pushkar-07-camp.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
Making camp at the fair: herders pitch a striped cloth tent on the sand, a boy tethers two Marwari horses to pegs, a woman tends a small cooking fire, camels resting behind, dusk. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 20 · Pushkar · Dawn grooming

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 4:3 · **File name:** `pushkar-08-grooming.png` · **Ships as:** `public/images/pushkar/pushkar-08-grooming.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
Dawn grooming at the fair: a groom washes and brushes a grey Marwari stallion beside a stone water trough, water bright on its coat, other horses waiting at their pegs in the soft early light. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 21 · Pushkar · Dressing the horse

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 4:3 · **File name:** `pushkar-09-dressing.png` · **Ships as:** `public/images/pushkar/pushkar-09-dressing.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
Dressing the horse for the fair: two men fit an embroidered saddle cloth, silver ornaments and a tasselled red bridle on a bay Marwari, more trappings laid out on a carpet beside them. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 22 · Pushkar · The ears

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 1:1 · **File name:** `pushkar-10-ears.png` · **Ships as:** `public/images/pushkar/pushkar-10-ears.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
A close study of a black Marwari stallion's head in profile against a plain gold ground, the inward-curving ear tips almost touching, a decorated headstall, the eye calm and alert. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 1:1, high resolution.
```

#### 23 · Pushkar · The trial

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 4:3 · **File name:** `pushkar-11-trial.png` · **Ships as:** `public/images/pushkar/pushkar-11-trial.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
The trial: a handler leads a chestnut Marwari out at a brisk trot along a sand lane between tents while a buyer in a white turban and his son watch closely from the side. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 24 · Pushkar · The bargain

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 4:3 · **File name:** `pushkar-12-bargain.png` · **Ships as:** `public/images/pushkar/pushkar-12-bargain.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
The bargain: a breeder and a buyer sit facing each other on a patterned carpet under a cloth awning, their hands clasped to seal the deal, the bay Marwari standing behind them; no money shown. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 25 · Pushkar · The farrier

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 4:3 · **File name:** `pushkar-13-farrier.png` · **Ships as:** `public/images/pushkar/pushkar-13-farrier.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
The farrier at the fair: a farrier crouches to fit a shoe to a horse's hind hoof on a small anvil, a boy holds the halter of the patient Marwari, tools laid on a cloth beside him. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

#### 26 · Pushkar · The judging

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 16:9 · **File name:** `pushkar-14-judging.png` · **Ships as:** `public/images/pushkar/pushkar-14-judging.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
The judging: decorated Marwari horses are presented one by one in an open sand ring before a row of seated judges under an awning, spectators standing along the rope around the ring. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 16:9, high resolution.
```

#### 27 · Pushkar · Night camp

- **Client requirement:** Prepared 1 Dec 2026 in `docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md` (jobs 39 to 48): ten new miniatures that fill the Pushkar story between the five plates the page already uses. The prompt below is the same text, taken from `scripts/gemini-jobs.json`.
- **Website section:** /history/pushkar · storyline picture, not on the page yet (owned by the session that built the page)
- **Aspect ratio:** 4:3 · **File name:** `pushkar-15-night.png` · **Ships as:** `public/images/pushkar/pushkar-15-night.webp` (+ `.avif`)
- **Attach:** `REF-L-pushkar-plate-1.jpg`, `REF-M-pushkar-plate-5.jpg`, `REF-D-marwari-ears.jpg`
- **Reject if not:** the Marwar-school miniature look: flat perspective, gold leaf, aged paper, one hand across all ten; no temples, idols, ghats or religious figures; Marwari ears lyre-shaped; every horse complete; no text.

```text
Night camp at the fair: lanterns glow among the tents, Marwari horses rest at their pegs, a herder sits by a small fire under a sky full of stars, a camel asleep nearby. Marwari ears curve inward at the tips until they nearly touch, like a lyre; never straight or hooked. An 18th-century Rajput miniature painting of the Marwar school, flat perspective, mineral pigments, burnished gold leaf, fine brushwork, aged paper, dark margins, archival museum photograph of the painting. No text, no lettering, no numbers, no logos, no signage, no watermark. Aspect ratio 4:3, high resolution.
```

---

## Not in this session

- The `studio-helmet` picture already exists; it needs a place on the page, not a new picture.
- Cards IV to VI on /fleet, the /safety curtain frames and the /about film lettering (owner decisions or video).
- `gallery-hall` (the home gallery's painted hall) belongs to PR #43.
- Licences (BnF, IWM) and the clean-ear uniform photo the Act II directive asks the owner to supply.

## What I do when the pictures come back

- **Peg run:** the four files replace the four stills; I check the dissolve between them reads as one run.
- **Night cameras:** each tile gets its own picture and a green tint added on the page (so the pictures can stay grey).
- **Stables:** the row replaces the current stalls picture on /schools; the interior becomes a second picture in the 6-stall section; the alt text and the 8.5 to 11.5 lakhs copy stay as they are.
- **Posters, saddle, stirrups, Shoorveer:** used only if clearly better than what is live (posters 2000 px or wider).
- **Pushkar, Hair Whorls, Formation:** files installed at their paths; page wiring stays with the session that owns each page.
