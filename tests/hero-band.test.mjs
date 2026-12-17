// The empty band under the nav (owner's screenshot of /command, 15 Dec 2026). The guide film is a 16:9 file; it used to sit in a
// box taller than 16:9 with object-contain, so a flat hard-coded cream showed above it. These tests pin the fix: the film box is
// exactly 16:9, the cream is a token, and the /cadets title photo fills the card under the bar instead of stopping short.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");

test("the /command guide's cream is the guide-cream token, never a hard-coded hex", async () => {
  const css = await read("app/globals.css");
  assert.match(css, /--color-guide-cream:\s*#e8c1a5;/);
  for (const file of ["components/sections/command/CommandHero.tsx", "components/sections/command/CursorScrubVideo.tsx"]) {
    const src = await read(file);
    assert.doesNotMatch(src, /bg-\[#/, `${file} must not hard-code a background hex`);
    assert.match(src, /bg-guide-cream/, `${file} uses the token`);
  }
});

test("the /command film box is exactly 16:9 on desktop and capped to the space under the bar", async () => {
  const src = await read("components/sections/command/CommandHero.tsx");
  assert.match(src, /aspect-video/, "phones and desktop both keep the 16:9 box");
  assert.doesNotMatch(src, /lg:aspect-auto/, "a free-height desktop box is what left the flat band");
  assert.doesNotMatch(src, /lg:absolute lg:bottom-0 lg:left-\[14%\] lg:right-\[-2%\] lg:top-/, "the film box is in the flow, not stretched between top and bottom");
  assert.match(src, /lg:w-\[min\(88%,calc\(\(100svh-clamp\(5\.5rem,9vh,7\.5rem\)\)\*16\/9\)\)\]/, "width never outgrows the height under the bar");
});

test("the /cadets title photo fills the card under the bar and the headline is centred against it", async () => {
  const src = await read("components/sections/cadets/CadetScenes.tsx");
  const title = src.slice(src.indexOf("export function CadetsTitle"), src.indexOf("/** §1 · S43"));
  assert.match(title, /lg:items-center/);
  assert.doesNotMatch(title, /lg:items-end/, "bottom alignment left a blank band under the bar");
  assert.doesNotMatch(title, /lg:h-\[min\(76svh,52rem\)\]/, "the photo no longer stops at 76svh");
  assert.match(title, /lg:h-\[calc\(100svh-clamp\(5\.5rem,9vh,7\.5rem\)-clamp\(3rem,9vh,6\.5rem\)\)\]/);
});

test("the /command hero keeps light-scope inks in the dark theme (cream ground, so the type must stay dark)", async () => {
  assert.match(await read("components/sections/command/CommandHero.tsx"), /className="guide-light /);
  const css = await read("app/globals.css");
  const rule = css.slice(css.indexOf('html[data-theme="dark"] .guide-light'));
  assert.ok(css.indexOf('html[data-theme="dark"] .guide-light') > css.indexOf('html[data-theme="dark"] :is(.tone-dark, .tone-light, .home-page)'), "declared after the dark block so it wins");
  assert.match(rule, /--color-bone: #30251e;/);
  assert.match(rule, /--color-sand: #4d3c30;/);
});
