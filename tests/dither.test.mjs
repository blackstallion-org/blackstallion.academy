// The ordered-dither field behind the quotations (owner, 1 Dec 2026; the shimmering "Portrait art" recipe was the Arabian panel's until the gallop film replaced it on 2 Dec 2026, the recipe stays): lib/motion/dither.ts maths and the
// gating rules of components/motion/fx/DitherBackdrop.tsx.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const d = await loadTs("lib/motion/dither.ts");

/** A cols×rows field drawn from a horizontal grey ramp (k samples per cell). */
function ramp(cols, rows, k = 3) {
  const w = cols * k;
  const h = rows * k;
  const px = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = Math.round((x / (w - 1)) * 255);
    const i = (y * w + x) * 4;
    px[i] = v; px[i + 1] = v; px[i + 2] = v; px[i + 3] = 255;
  }
  return px;
}

test("the owner's two recipes: 9 px cells, contrast 158 %, density 20; pulse and shimmer", () => {
  for (const r of [d.RECIPES.inkGarden, d.RECIPES.portraitArt]) {
    assert.equal(r.cell, 9);
    assert.equal(r.contrast, 1.58);
    assert.equal(r.density, 20);
    assert.equal(r.coverage, 1);
    assert.equal(r.intensity, 0.6);
  }
  assert.equal(d.RECIPES.inkGarden.anim, "pulse");
  assert.equal(d.RECIPES.portraitArt.anim, "shimmer");
});

test("the Bayer matrix is a permutation of 0 to 63", () => {
  assert.equal(d.BAYER8.length, 64);
  assert.deepEqual([...d.BAYER8].sort((a, b) => a - b), Array.from({ length: 64 }, (_, i) => i));
});

test("the luminance cap holds and scales the colour down with it", () => {
  const cells = d.buildCells(ramp(40, 10), 40, 10, 3, d.RECIPES.inkGarden, 0.6);
  for (const l of cells.lum) assert.ok(l <= 0.6 + 1e-6);
  const r = cells.colour[cells.cols - 1] & 0xff;
  assert.ok(r <= Math.round(0.6 * 255) + 1, `capped cell red ${r}`);
});

test("more density inks more cells; uninked cells are transparent", () => {
  const cells = d.buildCells(ramp(60, 20), 60, 20, 3, d.RECIPES.inkGarden);
  const out = new Uint32Array(cells.colour.length);
  const low = d.fillFrame(cells, out, 0, { ...d.RECIPES.inkGarden, anim: "none", density: 20 });
  const high = d.fillFrame(cells, out, 0, { ...d.RECIPES.inkGarden, anim: "none", density: 80 });
  assert.ok(high > low, `${high} > ${low}`);
  d.fillFrame(cells, out, 0, { ...d.RECIPES.inkGarden, anim: "none" });
  assert.ok(out.some((v) => v === 0), "some cells are transparent");
  assert.ok(out.every((v) => v === 0 || v >>> 24 === 255), "inked cells are opaque");
});

test("pulse moves the whole field together; shimmer travels along the diagonal", () => {
  assert.equal(d.wave("pulse", 1, 1, 0), d.wave("pulse", 1, 1, 0.7), "pulse ignores the cell's phase");
  assert.notEqual(d.wave("shimmer", 1, 1, 0), d.wave("shimmer", 1, 1, 0.25), "shimmer depends on the phase");
  assert.equal(d.wave("none", 3, 1, 0.5), 0);
  const cells = d.buildCells(ramp(60, 20), 60, 20, 3, d.RECIPES.inkGarden);
  const out = new Uint32Array(cells.colour.length);
  const counts = [0, 0.5, 1, 1.5, 2].map((t) => d.fillFrame(cells, out, t, d.RECIPES.inkGarden));
  assert.ok(new Set(counts).size > 1, "the pulse changes how many cells are inked over time");
});

test("a 300×200 frame fills in under 10 ms", () => {
  const cells = d.buildCells(ramp(300, 200, 1), 300, 200, 1, d.RECIPES.portraitArt);
  const out = new Uint32Array(cells.colour.length);
  d.fillFrame(cells, out, 0, d.RECIPES.portraitArt);
  const t0 = performance.now();
  for (let i = 0; i < 20; i++) d.fillFrame(cells, out, i / 24, d.RECIPES.portraitArt);
  const per = (performance.now() - t0) / 20;
  assert.ok(per < 10, `${per.toFixed(2)} ms per frame`);
});

test("the component is decorative, pauses itself and respects the reader", async () => {
  const src = await readFile(path.join(root, "components/motion/fx/DitherBackdrop.tsx"), "utf8");
  for (const s of ["aria-hidden", "mediaCrossOrigin", "visibilitychange", "saveDataMode", "useReducedMotion", "whenNearViewport", "IntersectionObserver", "ResizeObserver", "imageRendering: \"pixelated\""]) {
    assert.ok(src.includes(s), s);
  }
  assert.match(src, /try \{\s*pixels = sctx\.getImageData/, "getImageData is guarded");
  assert.ok(src.includes("entries[entries.length - 1].isIntersecting"), "the observer reads the latest entry");
  assert.match(src, /last = now - \(\(now - last\) % interval\)/, "the frame cap keeps its remainder");
  assert.ok(src.includes("picture.onerror"), "a failed load is handled");
  assert.match(src, /unreadable = true;\s*resize\.disconnect\(\)/, "an unreadable picture stops rebuilding on resize");
});
