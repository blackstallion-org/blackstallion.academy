// The owner's replacement images (2 Dec 2026): 15 from bsah-replacement-images-17.zip plus the two pictures pasted into the chat
// (cadets in a row, the grey Marwari under the lantern arch). Each lands in its slot under a NEW file name, so no cached old file can show.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFileSync(path.join(root, p), "utf8");
const onDisk = (p) => existsSync(path.join(root, "public", p));
const { media, avifTwin } = await loadTs("lib/content/media.ts");
const fleet = await loadTs("lib/content/fleet.ts");

const KEYS = {
  pegApproach: "/media/peg-approach-v2.webp",
  pegAlign: "/media/peg-align-v2.webp",
  pegLift: "/media/peg-lift-v2.webp",
  pegCarry: "/media/peg-carry-v2.webp",
  currFormation: "/media/curr-formation-v2.webp",
  journalWhorl: "/media/journal-whorl-v2.webp",
  cctvShoorveer: "/media/cctv-shoorveer.webp",
  cctvRanbanka: "/media/cctv-ranbanka.webp",
  cctvZilzal: "/media/cctv-zilzal.webp",
  cctvGajraj: "/media/cctv-gajraj.webp",
  schoolStallsExterior: "/media/stalls-exterior.webp",
  schoolStallsInterior: "/media/stalls-interior.webp",
  fleetChetak: "/images/fleet/portraits/shoorveer-v2.webp",
  // 3 Dec 2026: the owner's two pictures that replace the white-shirt cadet on the home page
  schoolPartnership: "/media/school-partnership-v2.webp",
  homeCircuitCadet: "/media/bg-charge-v2.webp",
};

test("every replaced slot points at its new file, which ships (with an AVIF twin under /media), with a real alt text", () => {
  for (const [key, file] of Object.entries(KEYS)) {
    assert.equal(media[key]?.file, file, key);
    assert.ok(onDisk(file), `${file} is missing`);
    if (file.startsWith("/media/")) assert.ok(onDisk(file.replace(/\.webp$/, ".avif")), `${file} has no AVIF twin`);
    assert.ok(media[key].alt.length >= 40, `${key} alt is too short to describe the picture`);
  }
  assert.equal(avifTwin("/media/peg-lift-v2.webp"), "/media/peg-lift-v2.avif");
});

test("the keys the new pictures retired are gone, so nothing can still show the old pictures", () => {
  assert.equal(media.fleetStallcam, undefined, "one stall-cam still cropped four ways is replaced by four feeds");
  assert.equal(media.schoolStables, undefined, "replaced by the exterior and the interior");
});

test("/fleet: four feeds, one picture each, in the order of the cameras; the curtain frame uses the first", async () => {
  assert.deepEqual(fleet.feeds.map((f) => f.image), ["cctvShoorveer", "cctvRanbanka", "cctvZilzal", "cctvGajraj"]);
  assert.deepEqual(fleet.feeds.map((f) => f.horse), ["Shoorveer", "Ranbanka", "Zilzal", "Gajraj"]);
  const scenes = read("components/sections/fleet/FleetScenes.tsx");
  assert.match(scenes, /<FilmImage name=\{f\.image\}/);
  assert.doesNotMatch(scenes, /fleetStallcam|positions\[i\]/);
  assert.match(read("lib/content/curtains.ts"), /image: "cctvShoorveer", time: "IV", title: "Watched at night\."/);
});

test("/schools: the six-stall panel shows the exterior, the stalls card the interior", () => {
  assert.match(read("components/sections/schools/SixStallCitadel.tsx"), /name="schoolStallsExterior"/);
  assert.match(read("components/sections/schools/SchoolScenes.tsx"), /image: "schoolStallsInterior",\s*title: "Biometric Equine Stalls"/);
});

test("Shoorveer's registry portrait is the new studio picture; the others keep their own file names", () => {
  assert.ok(fleet.fleetPortraits.shoorveer.endsWith("/images/fleet/portraits/shoorveer-v2.webp"));
  assert.ok(fleet.fleetPortraits.kesar.endsWith("/images/fleet/portraits/kesar.webp"));
  assert.equal(Object.keys(fleet.fleetPortraits).length, 12);
});

test("/history/india and /history/world open on the owner's portrait posters, whole on wide screens", () => {
  const ledger = JSON.parse(read("docs/history-scrolls/ASSET_LEDGER.json")).assets;
  for (const [id, dir] of [["IN-POSTER", "india"], ["WO-POSTER", "world"]]) {
    const a = ledger.find((x) => x.id === id);
    assert.equal(a.path, `/images/history/${dir}/poster-v3.webp`);
    assert.equal(a.backdrop, `/images/history/${dir}/poster-v3-blur.webp`);
    assert.deepEqual([a.width, a.height], [1536, 2048]);
    assert.equal(a.status, "accepted");
    assert.ok(a.review && a.alt.length > 60);
    for (const f of [a.path, a.backdrop, a.path.replace(/\.webp$/, ".avif")]) assert.ok(onDisk(f), f);
  }
  const poster = read("components/film/StoryPoster.tsx");
  assert.match(poster, /const portrait = height > width/);
  assert.match(poster, /lg:h-\[var\(--pp-h\)\]/, "the frame is full height from lg");
  assert.match(poster, /order-first -mx-\[max\(16px,4vw\)\]/, "below lg the whole painting sits edge to edge above the title, which is on plain canvas (no wash needed for AA)");
  assert.match(poster, /pt-16/, "below lg the painting starts under the 64 px nav");
  assert.match(poster, /max\(120px,clamp\(7\.5rem,14vh,10rem\)\)/, "the nav's 120 px stay clear above the frame");
  assert.match(read("components/history-scroll/HistoryPages.tsx"), /backdrop=\{a\.backdrop \? asset\(a\.backdrop\) : undefined\}/);
});

test("/equipment: slides 1 and 2 show the owner's saddle and stirrups, 4:3 studio shots", () => {
  const src = read("components/sections/equipment/EquipmentCrispHeader.tsx");
  assert.match(src, /cavalry-saddle-v2\.webp/);
  assert.match(src, /stirrups-stainless\.webp/);
  assert.doesNotMatch(src, /traditional-saddle\.webp|english-stirrup\.webp/);
  for (const f of ["images/equipment/cavalry-saddle-v2.webp", "images/equipment/stirrups-stainless.webp"]) assert.ok(onDisk(f), f);
});

test("home page: the Campus Partnership door and the circuit band show the owner's two new cadets; /tournaments keeps its own picture (3 Dec 2026)", () => {
  assert.match(read("components/sections/home/Doors.tsx"), /image: "schoolPartnership"/);
  assert.match(read("components/sections/home/HomeCircuit.tsx"), /<FilmImage name="homeCircuitCadet"/);
  assert.doesNotMatch(read("components/sections/home/HomeCircuit.tsx"), /bgCharge/);
  assert.equal(media.bgCharge.file, "/media/bg-charge.png", "the tournaments scene keeps its lance-at-the-peg picture");
  assert.doesNotMatch(media.schoolPartnership.alt + media.homeCircuitCadet.alt, /white shirt/i, "the new pictures show navy jackets");
});
