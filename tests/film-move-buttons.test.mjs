// 2 Dec 2026 (owner): the opening film left the home page for /legend, the gold travelling light is on every button, and /about's
// "Six truths" photograph is gone.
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

test("every call to action carries the gold travelling light (BrassBorder); text links stay text", () => {
  const marks = read("components/film/Marks.tsx");
  const cta = marks.slice(marks.indexOf("export function Cta"), marks.indexOf("export function Arrow"));
  assert.equal((cta.match(/<BrassLink/g) ?? []).length, 2, "solid and ghost");
  assert.match(cta, /light="--color-night"/, "the filled button's light is the night token (gold on gold would vanish)");
  assert.match(cta, /variant === "link"[\s\S]*<Link /, "the link variant is still a plain text link");
  const close = read("components/sections/home/HomeClose.tsx");
  assert.doesNotMatch(close, /\) : \(\s*<Link/, "the closing buttons are all BrassBorder, not only the first");
  for (const f of [
    "components/site/SiteNav.tsx", "components/sections/home/Doors.tsx", "components/sections/legend/MarwariOrigins.tsx",
    "components/sections/legend/journey/MarwariJourney.tsx", "components/sections/schools/MouGenerator.tsx", "components/sections/shared/LeadForm.tsx",
    "components/sections/verify/Verifier.tsx", "components/registration/ApplyForms.tsx", "components/sections/home/SovereignGallery.tsx",
  ]) assert.ok(read(f).includes("BrassBorder"), f);
  // BrassBorder takes its light from a role token, never a hex
  assert.match(read("components/motion/fx/BrassBorder.tsx"), /light = "--color-gold"/);
});

test("/about's six truths run without the photograph", () => {
  const truths = read("components/sections/about/Truths.tsx");
  assert.doesNotMatch(truths, /FilmImage|bondField/);
});
