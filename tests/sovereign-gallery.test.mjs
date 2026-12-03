// The Sovereign Gallery (owner, 1 Dec 2026): the generated canvas, its tiles and hotspots, and the ninth homepage section.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const read = (p) => readFileSync(path.join(root, p), "utf8");
const scene = JSON.parse(read("public/gallery/scene.json"));
const manifest = JSON.parse(read("scripts/gallery/manifest.json"));

test("all 51 of the owner's assets are in the painting, once each", () => {
  const ids = scene.hotspots.map((h) => h.id).sort();
  assert.equal(ids.length, 51);
  assert.equal(new Set(ids).size, 51);
  assert.deepEqual(ids, manifest.assets.map((a) => a.id).sort());
});

test("every hotspot lies on the canvas and every zoom destination exists", () => {
  const ids = new Set(scene.hotspots.map((h) => h.id));
  for (const h of scene.hotspots) {
    // paintings sit wholly on the canvas; props (pillars, curtains) may run off its edge like a stage proscenium
    if (!h.id.startsWith("F")) for (const [x, y] of h.quad) assert.ok(x >= 0 && x <= 1 && y >= 0 && y <= 1, `${h.id} at ${x},${y}`);
    for (const z of h.zoom) assert.ok(ids.has(z), `${h.id} -> ${z}`);
  }
  // every painting's canvas was found in the hall (no layout fallbacks)
  assert.deepEqual(scene.missing, []);
});

test("the Deep Zoom pyramid, the poster and every painting's native flat are shipped", () => {
  assert.match(read("public/gallery/sovereign.dzi"), new RegExp(`Height="${scene.canvas[1]}"[\\s\\S]*Width="${scene.canvas[0]}"`));
  assert.ok(existsSync(path.join(root, "public/gallery/sovereign_files/0/0_0.jpeg")));
  for (const f of ["sovereign-still.webp", "sovereign-still.avif"]) assert.ok(existsSync(path.join(root, "public/gallery", f)), f);
  for (const h of scene.hotspots.filter((h) => !h.id.startsWith("F"))) assert.ok(existsSync(path.join(root, `public/gallery/flats/${h.id}.webp`)), h.id);
});

test("the ninth homepage section loads the viewer lazily and respects Data Saver and reduced motion", () => {
  const page = read("app/page.tsx");
  assert.match(page, /<Doors \/>[\s\S]*<SovereignGallery \/>[\s\S]*<HomePassport \/>/);
  const src = read("components/sections/home/SovereignGallery.tsx");
  assert.match(src, /await import\("openseadragon"\)/, "OpenSeadragon is imported on demand, outside the first-load bundle");
  assert.doesNotMatch(src, /^import OpenSeadragon/m);
  for (const s of ["whenNearViewport", "saveDataMode", "useReducedMotion", "scrollToZoom: false", "requestFullscreen"]) assert.ok(src.includes(s), s);
});
