// 2 Dec 2026 (owner): the opening film left the home page for /legend, and /about's "Six truths" photograph is gone.
// 3 Dec 2026 (owner): the gold travelling light stays on the main buttons only; every secondary button is quiet (`glow={false}`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const read = (p) => readFileSync(path.join(root, p), "utf8");

test("the home page has no video: the opening film plays on /legend, above the Marwar Journey film", () => {
  const hero = read("components/sections/home/Hero.tsx");
  assert.doesNotMatch(hero, /HeroFilm/);
  const origins = read("components/sections/legend/MarwariOrigins.tsx");
  assert.match(origins, /<HeroFilm anchor="opening-film" \/>/);
  assert.ok(origins.indexOf("<HeroFilm") < origins.indexOf("<MarwariFilm"), "the opening film comes first");
  // the player keeps its Skip button when placed on another page (its id still marks it as the opening film)
  assert.match(read("components/sections/home/HeroFilm.tsx"), /id=\{anchor \?\? film\.id\}/);
});

test("the gold travelling light is for the main buttons only; secondary buttons and text links are quiet", () => {
  const border = read("components/motion/fx/BrassBorder.tsx");
  // BrassBorder takes its light from a role token, never a hex, and `glow={false}` draws the same button without the canvas
  assert.match(border, /light = "--color-gold"/);
  assert.match(border, /glow = true/, "the light is on by default");
  assert.match(border, /\{glow && \(\s*<canvas/, "no canvas without the light");
  assert.match(border, /if \(!glow \|\| saveDataMode\(\)\) return;/, "no observers or animation loop without the light, or in lite mode (weak phones)");

  const marks = read("components/film/Marks.tsx");
  const cta = marks.slice(marks.indexOf("export function Cta"), marks.indexOf("export function Arrow"));
  assert.equal((cta.match(/<BrassLink/g) ?? []).length, 2, "solid and ghost");
  assert.match(cta, /light="--color-night"/, "the filled button's light is the night token (gold on gold would vanish)");
  const ghost = cta.slice(cta.lastIndexOf("<BrassLink"));
  assert.match(ghost, /glow=\{false\}/, "the outlined (ghost) button has no light");
  const solid = cta.slice(cta.indexOf("<BrassLink"), cta.lastIndexOf("<BrassLink"));
  assert.doesNotMatch(solid, /glow=\{false\}/, "the filled (solid) button keeps the light");
  assert.match(cta, /variant === "link"[\s\S]*<Link /, "the link variant is still a plain text link");

  // the header's "Enrol a cadet" and the form submits keep the light
  for (const f of ["components/site/SiteNav.tsx", "components/sections/shared/LeadForm.tsx", "components/sections/verify/Verifier.tsx", "components/registration/ApplyForms.tsx"]) {
    const src = read(f);
    assert.ok(src.includes("BrassBorder"), f);
    assert.doesNotMatch(src, /glow=\{false\}/, `${f}: a main button lost its light`);
  }
  // the closing section lights only its first (main) button
  assert.match(read("components/sections/home/HomeClose.tsx"), /glow=\{i === 0\}/);
  // secondary buttons and chips are quiet
  for (const f of [
    "components/sections/home/Doors.tsx", "components/sections/legend/MarwariOrigins.tsx", "components/sections/legend/journey/MarwariJourney.tsx",
    "components/sections/schools/MouGenerator.tsx", "app/error.tsx",
  ]) assert.match(read(f), /glow=\{false\}/, f);
});

test("the Marwar Journey has no bottom act bar; its act links live in the side rail on wide screens", () => {
  const journey = read("components/sections/legend/journey/MarwariJourney.tsx");
  assert.doesNotMatch(journey, /phoneBar|phoneTrack|phoneFill/);
  assert.match(journey, /aria-label="Acts of the Marwari story"/, "the side rail stays");
  assert.doesNotMatch(read("components/sections/legend/journey/journey.module.css"), /\.phoneBar|\.phoneTrack|\.phoneFill/);
});

test("/about's six truths run without the photograph", () => {
  const truths = read("components/sections/about/Truths.tsx");
  assert.doesNotMatch(truths, /FilmImage|bondField/);
});
