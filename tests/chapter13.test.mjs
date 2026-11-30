// Chapter 13 · The Citadel (founder's directive, 29 Nov 2026, with the owner's two adjustments). Run with `npm test`.
// Pins what the third review (30 Nov 2026) found unguarded: the owner's estimate line, the archived Council, the two redirects,
// the 6-stall sizes on the /contact school form, the corridor framing of the hub pages, and that the database migration is
// marked as the design tree only. What it does NOT prove: how any of it renders (the e2e smoke and the screenshots do that).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (f) => readFile(path.join(root, f), "utf8");
const schools = await loadTs("lib/content/schools.ts");

test("the civil estimate is the owner's middle ground, word for word, and never the PDF's higher figure", async () => {
  const e = schools.sixStall.estimate;
  assert.equal(e.title, "Indicative Baseline Civil & Arena Setup");
  assert.equal(e.figure, "~₹8.5 Lakhs – ₹11.5 Lakhs");
  assert.equal(
    e.note,
    "indicative, site-dependent estimate based on local soil conditions and existing school boundary/water infrastructure; bespoke spectator pavilions, covered arenas, or expanded stable wings are tailored during on-campus leadership visits",
  );
  assert.equal(schools.sixStallBase.capexLabel, e.figure, "the MOU and the page write the figure the same way");
  for (const f of ["lib/content/schools.ts", "lib/content/mou.ts", "components/sections/schools/SixStallCitadel.tsx", "components/sections/schools/MouGenerator.tsx"]) {
    assert.doesNotMatch(await read(f), /15\.50|20\.70/, `${f} carries the retired ₹15.50–20.70 L figure`);
  }
});

test("the Sovereign Council is archived, not deleted, and comes back without placeholder portraits", async () => {
  assert.equal(schools.council.visible, false);
  const page = await read("app/schools/page.tsx");
  assert.match(page, /\{council\.visible && <SovereignCouncil \/>\}/);
  const card = await read("components/sections/schools/SovereignCouncil.tsx");
  assert.doesNotMatch(card, /Portrait to follow|Default profile picture/, "PDF part 03 #3: no empty placeholder avatars");
});

test("the owner's /schools/network address and the folded 01C page redirect", async () => {
  const config = await read("next.config.mjs");
  assert.match(config, /source: "\/schools\/network", destination: "\/schools#network"/);
  assert.match(config, /source: "\/schools\/zone-01c-gachibowli", destination: "\/schools\/zone-01b-begumpet", permanent: true/);
});

test("the /contact school form offers the 6-stall base sizes, not the retired tiers", async () => {
  const gates = await read("components/sections/contact/Gates.tsx");
  assert.match(gates, /About 0\.18–0\.21 acre \(6-stall base\)/);
  assert.match(gates, /60–100 cadets/);
  assert.doesNotMatch(gates, /"1\.5\+ Acres"|"300\+"/);
});

test("hub pages and pins present a planned corridor, not a working campus", async () => {
  const hub = await read("app/schools/[slug]/page.tsx");
  assert.match(hub, /Planned corridor · not a campus/);
  assert.match(hub, /6-stall base · sample/);
  assert.doesNotMatch(hub, /"Book a"|voice="hub visit\."/);
  for (const h of schools.hubs) {
    assert.equal(h.tier, "standard", `${h.slug} still carries a retired tier id`);
    assert.ok(h.cadets >= 60 && h.cadets <= 100, `${h.slug}: the 6-stall base serves 60–100 cadets`);
  }
});

test("the ten-circuit migration says it is the design tree, never the live project", async () => {
  const sql = await read("supabase/migrations/20261129001000_ten_circuits.sql");
  assert.match(sql, /NOT for the live project/);
  assert.match(sql, /raise exception 'ten_circuits:/, "it refuses to relabel a zone or hub that rows still point at");
});
