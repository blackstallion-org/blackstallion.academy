# The Sovereign Gallery

> **Removed from the website on 3 Dec 2026 (owner's request).** The homepage section, its component (`components/sections/home/SovereignGallery.tsx`), content (`lib/content/sovereign-gallery.ts`), the deep-zoom files (`public/gallery/`) and the `openseadragon` package are gone; they are in git history (commit before this one). What remains is the archive below: the 51 source artworks and the build scripts in `scripts/gallery/`.

One monumental painting that contains every one of the owner's 51 Sovereign Gallery artworks. It is a royal equestrian picture
gallery in the manner of Giovanni Paolo Panini's "paintings within paintings", explored by deep zoom. (Owner's brief, 1 Dec 2026.)

## Assets
The owner delivered `sovereign_gallery_51_assets.zip`. Its manifest is copied to `scripts/gallery/manifest.json`, with titles, palette and
`zoom_destinations`.

| Group | Count | Size | Role in the painting |
|---|---|---|---|
| 00 master | 1 | 1376×768 | Centrepiece of the back wall: the gallery hung inside itself |
| A architecture | 8 | 1376×768 | Vedute on the back wall; A07 (the ceiling fresco) fills the oval coffer of the vault |
| B legends | 10 | 16:9 and 3:4 | The back wall's salon hang. B01 (Pratap & Chetak) and B04 (Lakshmibai) flank the centrepiece |
| C the Marwari | 8 | 16:9 and 3:4 | Left wall |
| D the instrument | 8 | 16:9 and 3:4 | Right wall |
| E the academy | 8 | 16:9 and 3:4 | E01–E04 on the left wall, E05–E08 on the right |
| F assembly | 8 | transparent | Props, listed below |

**The F props:**
- F04 sandstone pillars frame the view.
- F03 wine curtains are tied back at the pillars.
- F06 doors stand in the left wall.
- F02 is the black Marwari sculpture, centre floor.
- F05 books and F08 the saddle display sit in the foreground.
- F01 is an empty gilt frame leaning against the floor.
- F07 is the crest above the back wall.

Gemini's visible sparkle was reversed exactly with `scripts/gemini-unmark.py`. The cleaned sources are committed as WebP (q94) in
`scripts/gallery/sources/`, so the painting can be rebuilt without the ZIP.

## How the painting is made (`scripts/gallery/`)
1. **`layout.py` (the geometry):**
   - A 16:9 one-point perspective, vanishing point (0.50, 0.55).
   - The back wall is frontal (x 0.25–0.75, y 0.16–0.78): an 18-frame salon hang in three tiers.
   - The side walls are planes mapped by homography: 12 frames each, in three tiers × four columns, u 0.36–0.97 (the left wall stops at
     0.82 for the doors).
   - An oval coffer sits in the vault.
   - Writes `scene-layout.json` and `guide.png`, the blockout the hall is painted over.
2. **The hall (`hall-jobs.json`, run by `scripts/gemini-image.mjs`):**
   - One oil painting of the hall at 4K, painted over the guide.
   - It must contain:
     - every frame hung where the guide puts it;
     - inside each, a blank, flat, mid-grey canvas;
     - the coffer blank too;
     - a few small figures for scale;
     - an empty foreground floor.
   - Gemini paints the frames, walls, light and figures, so they are one painting.
3. **`compose.py` (the composite):**
   - **Find:** each grey canvas near its expected spot.
   - **Set:** each artwork into its canvas by homography, lit by that canvas's own grey shading (the grey is the light map), with the
     frame lip's inner shadow and a little haze on the side walls.
   - **Place:** the props with contact shadows, graded to the hall's light.
   - **Finish:** one skin over everything (warm varnish, vignette, canvas weave, grain).
   - **Output:** the master (12288 px wide), a 4K preview, each artwork's graded flat, and `scene.json` (every artwork's quad on the
     canvas, its title, collection and zoom destinations).
4. **`tiles.mjs`:** the Deep Zoom pyramid (sharp, JPEG q84, 510 px tiles with 1 px overlap) and the flats as WebP.

**Commands:**
```
python3 scripts/gallery/layout.py scripts/gallery
NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node scripts/gemini-image.mjs scripts/gallery/hall-jobs.json   # needs image credit
python3 scripts/gallery/compose.py --hall output/gemini/gallery-hall.png --sources scripts/gallery/sources --out output/gallery
node scripts/gallery/tiles.mjs output/gallery public/gallery
```

## Zoom technology
- **Deep Zoom (DZI):** an image pyramid, each level half the size of the one above, cut into tiles. The viewer loads only the tiles on
  screen, so a 12288 × 6858 painting opens as fast as a small image.
  - A test build of the composite on a stand-in hall gave 490 tiles and about 10 MB.
  - The real hall will be larger, since a painting compresses less well than flat colour.
- **OpenSeadragon 5** (`openseadragon` in package.json, the owner's choice): a mature, accessible deep-zoom viewer. It provides:
  - tiled loading, pinch and wheel zoom, keyboard pan and zoom;
  - `viewport.fitBounds()` for a framed fly-to;
  - `addTiledImage()` to lay an artwork's own native flat over its spot, so zooming never shows upscaled pixels where the master holds
    a picture smaller than its source.
  - Tested headless on the stand-in: overview, the centrepiece, B01 with its flat, and a right-wall piece.
- **GSAP** (already installed): drives the camera glide between artworks.
  - It tweens a proxy rectangle and calls `viewport.fitBounds(rect, true)` each frame, so motion follows the site's motion tokens and
    house curve instead of OpenSeadragon's spring.
  - The manifest's `zoom_destinations` give each artwork "next" links. The example chain 00 → A01 → B01 → C02 → C04 → D07 → D01 becomes a
    guided tour.
  - Reduced motion: instant jumps, no glide.

## Homepage (next round, after the owner approves the painting)
- **Placement:** a ninth section on `/`, the owner's override of the eight-section rule on 1 Dec 2026, to be recorded in CLAUDE.md and
  `app/page.tsx`.
- **The component:** `components/sections/home/SovereignGallery.tsx`, client-only and lazy.
  - The viewer mounts when the section nears the viewport; until then a still preview shows.
  - Hotspots, plus a keyboard-navigable list of the 43 paintings with titles.
  - The guided tour, and a full-screen button.
  - The top 80 px are kept clear of the nav.
- **Still to decide:** where the tiles are hosted (in the repo under `public/gallery/`, or the media bucket).
