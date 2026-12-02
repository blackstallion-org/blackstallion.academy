// Act III close-out (founder's directives, 30 Nov 2026): Chapter 16 · The Circuit (/tournaments), Chapter 17 · The Sovereign Ledger
// (/sovereign-ledger) and Chapter 18 · The Gate & Command (/contact). The verbatim copy is checked here, along with everything the
// directives asked to remove: sample standings, past dates, fake winners, internal sales notes, demo and draft tags, Mokila.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");
const records = await loadTs("lib/content/records.ts");
const council = await loadTs("lib/content/council.ts");
const ledger = await loadTs("lib/content/ledger.ts");
const gates = await loadTs("lib/content/gates.ts");
const site = await loadTs("lib/content/site.ts");
const schools = await loadTs("lib/content/schools.ts");
const satellite = await loadTs("lib/content/satellite-map.ts");

const circuitSources = ["app/tournaments/page.tsx", "app/tournaments/[slug]/page.tsx", "components/sections/tournaments/TournamentScenes.tsx"];

test("/tournaments: the STPCI charter sits under the title card, verbatim, and links to /stpci", async () => {
  assert.equal(council.council.charter.heading, "School Tent Pegging Council of India (STPCI)");
  assert.match(council.council.charter.body, /^Headquartered in Hyderabad, Telangana, the School Tent Pegging Council of India \(STPCI\) is the sanctioning body governing interscholastic cavalry sport/);
  assert.match(council.council.charter.body, /structured, age-appropriate school competition\.$/);
  assert.equal(council.council.charter.link.href, "/stpci");
  const page = await read("app/tournaments/page.tsx");
  assert.ok(page.indexOf("<CircuitTitle />") < page.indexOf("<CouncilCharter />"));
  assert.ok(page.indexOf("<CouncilCharter />") < page.indexOf("<QualifyingDisciplines />"));
  const scenes = await read("components/sections/tournaments/TournamentScenes.tsx");
  assert.match(scenes, /Sanctioned by the \{council\.name\} \(\{council\.short\}\)/);
});

test("/tournaments medal: opacity-only entrance (no scale pop) and the model is preloaded", async () => {
  const scenes = await read("components/sections/tournaments/TournamentScenes.tsx");
  const figure = scenes.slice(scenes.indexOf("<motion.figure"), scenes.indexOf("<ModelPlate"));
  assert.doesNotMatch(figure, /scale/);
  assert.match(await read("app/tournaments/page.tsx"), /preload\(asset\("\/models\/stpci-medal\.glb"\)/);
});

test("/tournaments: qualifying disciplines replace the sample standings", async () => {
  assert.equal(records.standings, undefined);
  assert.deepEqual(records.qualifyingDisciplines.map((d) => d.title), [
    "Interscholastic Tent Pegging (Individual & Squad)",
    "Timed Barrel & Gymkhana Equitation",
    "Ground & Mounted Archery Pathway",
  ]);
  for (const f of circuitSources) {
    const src = await read(f);
    assert.doesNotMatch(src, /1,?420|1,?280|1,?150|\bpts\b|Qualified for national finals|StandingsLanes|CountUp/, f);
    assert.doesNotMatch(src, /\bsample\b/i, `${f}: no sample tags on the circuit`);
  }
});

test("/tournaments fixtures: inaugural season, announcing soon, no dates, no scramble", async () => {
  assert.deepEqual(records.tournaments.map((t) => [t.window, t.name, t.zone, records.fixtureStatusLabel[t.status]]), [
    ["Inaugural season", "Sovereign Governor's Cup", "Zone 01 · Hyderabad Circuit", "Announcing soon"],
    ["Inaugural season", "Hyderabad Interschool Tent Pegging Meet", "Zone 01 · Hyderabad Circuit", "Announcing soon"],
    ["Inaugural season", "Junior Lancers Invitational", "Pan-India Qualifying Hubs", "Announcing soon"],
  ]);
  const data = JSON.stringify(records.tournaments);
  assert.doesNotMatch(data, /20\d\d|NOV|DEC|JAN/);
  for (const f of circuitSources) assert.doesNotMatch(await read(f), /ENTRIES OPEN|dateLabel|function Flip|ALPHA/, f);
});

test("old fixture addresses redirect to the new ones", async () => {
  const config = await read("next.config.mjs");
  for (const [from, to] of Object.entries(records.retiredTournamentSlugs)) {
    assert.ok(records.tournamentBySlug(to), `${to} exists`);
    assert.match(config, new RegExp(`source: "/tournaments/${from}", destination: "/tournaments/${to}", permanent: true`));
  }
});

test("/tournaments: the Governor's Laurels replace the hall of champions; no winners anywhere", async () => {
  assert.equal(records.champions, undefined);
  assert.deepEqual(records.laurels.map((l) => l.title), [
    "The Governor’s Cup (Perpetual School Shield)",
    "The Sovereign Archer’s Laurel",
    "Best Young Rider & Horsemanship Medal",
  ]);
  for (const f of [...circuitSources, "app/sovereign-ledger/page.tsx", "lib/content/ledger.ts"]) {
    const src = await read(f);
    assert.doesNotMatch(src, /Cadet (Alpha|Bravo|Charlie)|Hall of champions|<Podium|function Podium/i, f);
  }
});

test("Zone 01 hub cards and map cards: public wording, no internal sales notes", async () => {
  assert.equal(schools.hubPublicLine, "Target Academic Corridor · Partner School Hubs Forming");
  const scenes = await read("components/sections/schools/SchoolScenes.tsx");
  assert.doesNotMatch(scenes, /not contacted|not contracted|hubStatusLabel/);
  for (const p of satellite.hubPlaces) {
    assert.equal(p.status, schools.hubPublicLine);
    assert.doesNotMatch(`${p.eyebrow} ${p.status}`, /not contracted|not contacted|Planned corridor/);
  }
});

test("/tournaments keeps the peg run, the showcases and the doctrine; scrolls natively", async () => {
  const page = await read("app/tournaments/page.tsx");
  for (const s of ["<PegRun />", "circuitEvents", "<TournamentActionGallery />", 'doctrineLine("circuit")']) assert.ok(page.includes(s), s);
  // the line itself lives with the other five doctrine lines (2 Dec 2026)
  assert.ok((await read("lib/content/doctrine.ts")).includes("Victory belongs to the disciplined rein."));
  const native = await loadTs("lib/motion/native-scroll.ts");
  assert.ok(native.scrollsNatively("/tournaments") && native.scrollsNatively("/tournaments/governors-cup"));
  assert.ok(!native.scrollsNatively("/") && !native.scrollsNatively("/tournamentsx"));
  assert.match(await read("components/motion/SmoothScroll.tsx"), /!native && <ReactLenis/);
});

test("the action archive: one slide title at a time", async () => {
  const reel = await read("components/film/CinematicStoryReel.tsx");
  assert.doesNotMatch(reel, /scale: 4\.2/);
  assert.match(reel, /TITLE_OUT_END/);
  assert.doesNotMatch(reel, /overflow-visible/);
});

test("/sovereign-ledger: hero and four pillars verbatim; no tuition-share wording, no champions", async () => {
  assert.equal(ledger.ledgerHero.voice, "Where every horse, every hour, and every standard is on record.");
  assert.match(ledger.ledgerHero.sub, /^Progress in horsemanship is never a vague promise—it is written down\./);
  assert.deepEqual(ledger.ledgerHero.ctas.map((c) => c.href), ["/schools/access", "/schools/access#request-code"]);
  assert.deepEqual(ledger.ledgerPillars.items.map((p) => `${p.n} ${p.title}`), [
    "01 Equine & Studbook Record", "02 Cadet Progression & Ranks", "03 Arena & Safety Governance", "04 Gated School Board Brief",
  ]);
  const page = await read("app/sovereign-ledger/page.tsx");
  assert.match(page, /<LedgerPillars \/>[\s\S]*<ModelFlow \/>/);
  for (const src of [page, await read("lib/content/ledger.ts")]) assert.doesNotMatch(src, /shares in the tuition|roll of honour/i);
});

test("/contact: corridors, fees, desk and HQ as directed; no demo, sample or draft tags", async () => {
  assert.equal(gates.gateCopy.parents.line, "Structured horsemanship and character training for school-age cadets.");
  assert.equal(gates.gateCopy.schools.line, "Institutional equestrian programme partnership for schools building a 6-stall arena to BSAH specification.");
  assert.equal(gates.gateCopy.audit.line, "Live school assembly horsemanship demonstration covering horses, arena drills, and cadet standards.");
  const fees = gates.gateCopy.parents.pricing.join(" | ");
  for (const f of ["₹12,500 + GST", "₹14,750", "₹5,000 + GST", "₹5,900", "₹20,650"]) assert.ok(fees.includes(f), f);
  assert.equal(gates.gateCopy.parents.email, "parents@blackstallion.academy");
  assert.equal(gates.gateCopy.schools.email, "partners@blackstallion.academy");
  assert.equal(gates.gateCopy.audit.email, "partners@blackstallion.academy");
  assert.equal(site.hq.note, "Hyderabad, Telangana, India. Partner hubs operate on demarcated school campuses.");
  assert.equal(site.hq.hours, "Monday – Saturday, 09:00 – 18:00 IST");
  const contact = await read("app/contact/page.tsx");
  assert.doesNotMatch(contact, /\(sample\)/);
  assert.match(await read("components/sections/contact/GateBondScene.tsx"), /Every cadet meets an assigned horse before the first lesson: an open hand, a pause, and the horse chooses to come\s+the last few centimetres\./);
  const terminal = await read("components/sections/command/Terminal.tsx");
  assert.doesNotMatch(terminal, /Demo:|DEMO MODE|Not connected to live|Questions are not saved/);
  assert.doesNotMatch(await read("lib/content/command.ts"), /This demo|standings kept by regional zone|fixture shown on the site is a sample/);
  assert.doesNotMatch(await read("components/sections/shared/LeadFormExtras.tsx"), /pending legal review/);
  assert.doesNotMatch(await read("components/sections/contact/Gates.tsx"), /shares in the tuition/);
});

test("no Mokila on any of the three chapters", async () => {
  const files = [...circuitSources, "app/sovereign-ledger/page.tsx", "app/contact/page.tsx", "components/sections/contact/Gates.tsx",
    "lib/content/ledger.ts", "lib/content/gates.ts", "lib/content/records.ts", "lib/content/council.ts", "lib/content/chapters.ts"];
  for (const f of files) assert.doesNotMatch(await read(f), /mokila/i, f);
});
