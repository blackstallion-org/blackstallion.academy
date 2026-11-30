// Chapter 14 · The Studbook (/fleet), founder's directive (29 Nov 2026), as implemented on main by PR #32. The roster, names, titles
// and descriptions are the PDF's Part 02 verbatim; the copy lines are Part 01 verbatim; no invented microchip numbers.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");
const fleet = await loadTs("lib/content/fleet.ts");
const editorial = await loadTs("lib/content/marwari-editorial.ts");
const covenant = await loadTs("lib/content/covenant.ts");
const relight = await loadTs("lib/content/relight.ts");

const ROSTER = [
  ["01", "Kesar", "The Warrior", "Marwari", "Skewbald / Ablak", "Striking dual-tone coat paired with steady, courageous discipline; helps developing riders read balance and cadence clearly."],
  ["02", "Arbudh", "The Pillar", "Marwari", "Light Bay, 4 Socks", "Four white stockings and calm, unshakeable poise; a patient foundational mount that teaches cadets trust and steady posture."],
  ["03", "Zilzal", "The Tempest", "Marwari", "Jet Black", "Deep raven coat and proud inward-curving lyre ears; channels high athletic spirit into whisper-light arena control."],
  ["04", "Dhananjay", "The Archer", "Marwari", "Mahogany Bay", "Sure-footed rhythm and keen focus; anchors mounted archery and precision drills with unhurried composure."],
  ["05", "Shoorveer", "The Fearless", "Marwari", "Dark Bay, Blaze", "Broad-chested desert lineage known for bold heart, clean transitions, and steady nerve under the lance."],
  ["06", "Gajraj", "The Commander", "Marwari", "Dapple Grey", "Silver-dappled conformation with commanding presence and measured stride; sets the pace for senior squad formations."],
  ["07", "Pratap", "The Glory", "Marwari", "Golden Dun", "Hardy Marwar endurance and noble carriage; rewards quiet hands, breath control, and respectful ground-to-saddle partnership."],
  ["08", "Ranbanka", "The Valiant", "Kathiawari", "Chestnut Gold", "Alert Kathiawari profile with crisp lateral balance and clean corner geometry for intermediate arena schooling."],
  ["09", "Suryavanshi", "The Sunborn", "Kathiawari", "Bright Chestnut", "Sunlit coat and agile, sure-footed movement; responds immediately to subtle seat weight and disciplined rein contact."],
  ["10", "Vajra", "The Thunderbolt", "Kathiawari", "Deep Bay", "Explosive athleticism governed by calm obedience; bridges foundational arena work with competitive readiness."],
  ["11", "Abhimanyu", "The Prince", "Kathiawari", "Dark Chestnut", "Disciplined stamina and youthful spirit; guides intermediate cadets through collected trot and canter transitions."],
  ["12", "Yuvraj", "The Heir", "Kathiawari", "Light Bay", "Approachable, intelligent temperament that builds quiet confidence in cadets stepping into the stirrups for the first time."],
];

test("the roster is the directive's twelve: 7 Marwari + 5 Kathiawari, names, titles, coats and descriptions verbatim", () => {
  assert.deepEqual(fleet.fleet.map((s, i) => [String(i + 1).padStart(2, "0"), s.name, s.title, s.family, s.coat, s.description]), ROSTER);
  assert.equal(fleet.FLEET_TOTAL, 21, "the 21-stallion identity at the top stays");
  assert.equal(new Set(fleet.fleet.map((s) => s.id)).size, 12);
});

test("no invented microchip numbers: the registry reads 'Registered' until real ISO 11784 numbers exist", async () => {
  assert.ok(fleet.fleet.every((s) => !("chip" in s)));
  assert.doesNotMatch(await read("lib/content/fleet.ts"), /\d{3} \d{3} \d{3} \d{3} \d{3}/);
  assert.match(await read("components/sections/fleet/FleetScenes.tsx"), />Registered</);
});

test("no SAMPLE lines left on /fleet", async () => {
  const files = ["components/sections/fleet/FleetScenes.tsx", "components/sections/fleet/BloodlineIndex.tsx", "lib/content/fleet.ts", "lib/content/covenant.ts", "lib/content/curtains.ts"];
  for (const f of files) assert.doesNotMatch(await read(f), /records shown are samples|sample day|Sample profile|Pedigree \(sample\)/i, f);
  assert.equal(relight.relightScene.sample, undefined, "LIGHT THE STALLION carries no sample tag");
});

test("the registry closes with the directive's line and groups its rows by breed (row-group headers)", async () => {
  assert.equal(fleet.registryClose, "More in the registered registry — you will see them in your school arena soon.");
  const src = await read("components/sections/fleet/FleetScenes.tsx");
  assert.match(src, /\{registryClose\}/);
  assert.match(src, /scope="rowgroup"/);
  assert.doesNotMatch(src, /scope="colgroup"/, "a header inside a tbody labels a row group (review, 30 Nov 2026)");
});

test("the spotlight eyebrow is renamed and its titles keep off the horses' faces", async () => {
  const src = await read("components/sections/fleet/FleetScenes.tsx");
  assert.match(src, /sectionLabel="The stallion registry"/);
  assert.match(src, /sectionSubLabel="Marwari & Kathiawari lineage"/);
  assert.match(src, /titlesClearOfFaces/);
  assert.doesNotMatch(src, /Studbook Visualizer|21 Registered Fleet Stallions/i);
});

test("Foundation lines & temperament. One standard. replaces Eight bloodlines. One ledger.", async () => {
  const src = await read("components/sections/fleet/BloodlineIndex.tsx");
  assert.match(src, /Foundation lines &amp; temperament\./);
  assert.match(src, /One standard\./);
});

test("the app bridge sits directly above 'On camera, all night.', verbatim", async () => {
  assert.equal(fleet.stableLogBridge.title, "The Sovereign Stable Log — Connected to the BSAH Parent & Cadet App");
  assert.equal(
    fleet.stableLogBridge.body,
    "Every mount’s daily feed, veterinary round, workload cap, and evening rest check is logged digitally and synced with our academy roster—giving parents and school coordinators transparent visibility into how BSAH cares for its horses around the clock.",
  );
  const src = await read("components/sections/fleet/FleetScenes.tsx");
  assert.ok(src.indexOf("stableLogBridge.body") < src.indexOf('inscription="On camera"'));
});

test("the stable log: 05:30 · 06:00 · 06:20 · 07:00 in the morning, hydration moved from 14:00 to 16:30", () => {
  const times = fleet.careLog.map((l) => l.time);
  assert.deepEqual(times, ["05:30", "06:00", "06:20", "07:00", "15:30", "16:30", "18:30", "21:00"]);
  assert.equal(fleet.careLog.find((l) => l.item === "Hydration log").time, "16:30");
});

test("portraits of the breed: cards I Tassels of red, II Night and day, III Turquoise and VII On green are gone", () => {
  const titles = editorial.editorialGalleries.fleet.photos.map((p) => p.title);
  for (const t of ["Tassels of red", "Night and day", "Turquoise", "On green"]) assert.ok(!titles.includes(t), t);
});

test("frame III 'A touch on velvet.' shows the grounded still, not the floating 3D composite", () => {
  const touch = covenant.covenant.frames.find((f) => f.line === "A touch on velvet.");
  assert.equal(touch.model, undefined);
});

test("the retired placeholder names are gone from the shipped fleet content", async () => {
  for (const f of ["lib/content/fleet.ts", "lib/content/curtains.ts", "lib/content/relight.ts", "components/sections/fleet/FleetScenes.tsx"]) {
    assert.doesNotMatch(await read(f), /Chetak IX|\bVeer\b|\bTofan\b|\bBahadur\b|Kala Bhairav/, f);
  }
});
