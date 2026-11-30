// The satellite map in the Zones section of /schools: its data, honesty and wiring. Run with `npm test`.
// What this proves: the three Hyderabad markers lie inside Hyderabad, the eight national markers inside India, no marker is worded as an
// operating campus, ids are unique, the MapTiler key is read from the environment and never written into source, and the security policy
// lets the map's origin through. What it does NOT prove: that the imagery renders (checked in a browser) or the accuracy of the coordinates
// beyond the bounding boxes below.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const data = await loadTs("lib/content/satellite-map.ts");
const read = (f) => readFile(path.join(root, f), "utf8");

const inBox = ([lon, lat], [w, s, e, n]) => lon >= w && lon <= e && lat >= s && lat <= n;
const HYDERABAD = [78.2, 17.25, 78.6, 17.6];
const INDIA = [68, 6, 98, 36];

test("two Hyderabad corridors, inside Hyderabad (Zone 01C is at Vijayawada)", () => {
  assert.equal(data.hubPlaces.length, 2);
  assert.deepEqual(data.hubPlaces.map((p) => p.hubId).sort(), ["01A", "01B"]);
  for (const p of data.hubPlaces) assert.ok(inBox(p.lonLat, HYDERABAD), `${p.id} lies outside Hyderabad`);
});

test("ten circuits, the Vijayawada corridor and one heritage place, inside India", () => {
  assert.equal(data.nationalPlaces.filter((p) => p.kind === "circuit").length, 11);
  assert.equal(data.nationalPlaces.filter((p) => p.kind === "heritage").length, 1);
  assert.ok(data.nationalPlaces.some((p) => p.id === "circuit-01C" && Math.abs(p.lonLat[0] - 80.65) < 0.1), "01C sits at Vijayawada");
  for (const p of data.nationalPlaces) assert.ok(inBox(p.lonLat, INDIA), `${p.id} lies outside India`);
});

test("ids are unique and the tour visits every hub once", () => {
  const ids = data.allPlaces.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...data.tourOrder].sort(), ["01A", "01B"]);
});

test("no marker is worded as an operating campus or a signed agreement", () => {
  for (const p of data.allPlaces) {
    assert.match(p.status, /proposed|planned|heritage|not |forming/i, `${p.id}: status "${p.status}" must say what it is not`);
    assert.doesNotMatch(`${p.status} ${p.body}`, /\b(operating campus|now open|enrolling|signed partner)\b/i, p.id);
  }
 claude/practical-curie-sbo0ds
  // Chapter 16 directive (30 Nov 2026): hub cards carry the public line ("… Partner School Hubs Forming"), not the CRM lifecycle; the body
  // still says the corridor is proposed.
  for (const p of data.hubPlaces) {
    assert.equal(p.status, "Target Academic Corridor · Partner School Hubs Forming");
    assert.match(p.body, /proposed/i, `${p.id}: the card body still says the corridor is proposed`);
  }

  for (const p of data.hubPlaces) assert.match(p.status, /^Planned corridor · not a campus · Proposed/, `${p.id}: a hub pin is a planned corridor first`);
main
  for (const p of data.allPlaces) assert.doesNotMatch(`${p.eyebrow} ${p.title}`, /Royal Pavilion|Signature Hub|Standard Hub/, `${p.id} shows a retired tier`);
});

test("the India view frames Dehradun to Kerala, and the map can zoom out past it", async () => {
  const [[w, s], [e, n]] = data.views.india.bounds;
  for (const p of data.nationalPlaces) assert.ok(inBox(p.lonLat, [w, s, e, n]), `${p.id} falls outside the All India view`);
  assert.ok(inBox([77.58, 34.16], [w, s, e, n]), "Leh (Ladakh) is inside the All India view: the whole country, not only the network");
  assert.ok(inBox([76.95, 8.52], [w, s, e, n]), "Thiruvananthapuram is inside the All India view");
  const src = await read("components/sections/schools/SatelliteZoneMap.tsx");
  assert.doesNotMatch(src, /maxBounds: \[\[52, -8\], \[112, 46\]\]/, "the old bounds clipped the top of India on wide screens");
});

test("the key comes from the environment and is not in source; the policy lets MapTiler through", async () => {
  const files = ["components/sections/schools/SatelliteZoneMap.tsx", "lib/content/satellite-map.ts", "next.config.mjs", ".env.example"];
  const src = await Promise.all(files.map(read));
  assert.match(src[0], /process\.env\.NEXT_PUBLIC_MAPTILER_KEY/);
  for (const [i, text] of src.entries()) assert.doesNotMatch(text, /key=[A-Za-z0-9]{16,}/, `${files[i]} holds a literal key`);
  const config = src[2];
  assert.match(config, /const MAPTILER = "https:\/\/api\.maptiler\.com"/);
  assert.match(config, /img-src[^\n]*\$\{MAPTILER\}/);
  assert.match(config, /connect-src[^\n]*\$\{MAPTILER\}/);
});

test("attribution stays on: the control is added and not switched off", async () => {
  const src = await read("components/sections/schools/SatelliteZoneMap.tsx");
  assert.match(src, /new AttributionControl\(\{ compact: false \}\)/);
  assert.match(src, /maptiler\.com/);
});
