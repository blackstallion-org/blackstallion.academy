// The Desert Ancestry (founder's Lineage & Heritage directive, 30 Nov 2026), framed as tradition on the owner's decision: the founder's
// headline, eyebrow, subtitle, pillars, quote and scene captions verbatim; the Arabian-to-Marwar union told as Marwar's tradition with the
// debate stated, so the section agrees with /legend's origin scene and the fact-check (little Arab influence in the Marwari).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");
const { desertAncestry: d, ancestryScenes } = await loadTs("lib/content/desert-ancestry.ts");

test("the founder's eyebrow, headline, subtitle and quote, verbatim", () => {
  assert.equal(d.eyebrow, "The Desert Ancestry · From the Arabian Sands to Marwar");
  assert.equal(`${d.inscription} ${d.voice}`, "Before the crest of Marwar, there was the wind of Arabia.");
  assert.equal(d.subtitle, "How the ancient warhorses of the Arabian peninsula crossed maritime trade routes and desert corridors to shape India’s most legendary cavalry mount.");
  assert.equal(d.quote, "The Arabian gave the fire, the breath, and the courage; Marwar gave the crown, the loyalty, and the soil.");
  assert.match(d.body[0], /^Long before the fortresses of Marwar echoed with the thunder of hooves/);
});

test("framed as tradition: the union is Marwar's account, the debate is stated, nothing is settled genetics", () => {
  const text = d.body.join(" ");
  assert.match(text, /As Marwar’s horsemen tell it/);
  assert.match(text, /Breed historians still debate how much Arabian blood the Marwari carries/);
  assert.match(text, /Ain-i-Akbari/);
  assert.doesNotMatch(text, /From that union rose the Marwari/, "stated as fact in the directive; reworded as tradition");
  const visible = JSON.stringify({ d, scenes: ancestryScenes.map((s) => [s.kicker, s.title, s.line, s.credit]) });
  assert.doesNotMatch(visible, /\d+\s?%|per ?cent|genetic(ally)? (proven|confirmed)/i, "no genetic percentages in any visible text");
  assert.doesNotMatch(JSON.stringify({ d, ancestryScenes }), /Mokila|shipwreck|Haldighati/i);
});

test("four pillars with the Arabian foundation and the Marwari expression, verbatim", () => {
  assert.deepEqual(d.pillars.map((p) => `${p.n} ${p.title}`), ["01 Desert Stamina & Breath", "02 Courage & Loyalty", "03 Refinement & Carriage", "04 Dense Bone & Sure Footing"]);
  assert.equal(d.pillars[0].arabian, "Large windpipe, deep ribcage, and unmatched heat endurance bred across arid Arabian dunes.");
  assert.equal(d.pillars[2].marwari, "Noble head profile and proud crest crowned with Marwar’s signature inward-curving lyre ears.");
});

test("five scenes, captions verbatim, scene 02 the sea-lanes film (2 Dec 2026; the code-drawn chart stays as its fallback), no \"Illustration\" credit (owner, 1 Dec 2026)", async () => {
  assert.equal(ancestryScenes.length, 5);
  assert.deepEqual(ancestryScenes.map((s) => s.kicker), ["The Arabian sands", "The sea & Silk Road crossing", "The union in Marwar", "Brotherhood in the saddle", "The BSAH connection"]);
  assert.equal(ancestryScenes[0].line, "“Forged in the silence of the Arabian sands—where horse and rider shared one breath.”");
  assert.equal(ancestryScenes[4].line, "“Today, every BSAH cadet steps into that living lineage.”");
  assert.equal(ancestryScenes[1].art, "sea-lanes-film"); // was "ancestry-map" (drawn in code) until 2 Dec 2026
  for (const s of [0, 2, 3, 4]) assert.equal(ancestryScenes[s].credit, undefined);
  const map = await read("components/sections/legend/AncestryMap.tsx");
  for (const label of ["Arabian Sea", "Sindh", "Gujarat", "Thar", "Marwar"]) assert.match(map, new RegExp(`text: "${label}"`));
});

test("placed on /legend after the origins and mirrored on /about after The Thar", async () => {
  const legend = await read("app/legend/page.tsx");
  assert.ok(legend.indexOf("<MarwariOrigins />") < legend.indexOf("<DesertAncestry />") && legend.indexOf("<DesertAncestry />") < legend.indexOf("<MarwariJourney"));
  const about = await read("app/about/page.tsx");
  assert.ok(about.indexOf('<EditorialGallery page="about" />') < about.indexOf("<DesertAncestryTribute />"));
  assert.equal(d.more.href, "/legend#desert-ancestry");
  assert.match(await read("docs/BLUEPRINT.md"), /Arabian ancestry of the Marwari .*Tradition and trade only/);
});
