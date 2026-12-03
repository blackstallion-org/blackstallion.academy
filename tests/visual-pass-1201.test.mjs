// The owner's visual pass of 1 Dec 2026: the Marwar Journey film, the image disclaimers removed (archive credits kept), the
// curriculum stamps, the flat logo on /about, the horse-roads chart on Chapter 06 and the Pushkar Fair page.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");

test("the Marwar Journey: v5 on both players, no running time in the caption, the new music credited", async () => {
  const origins = await loadTs("lib/content/marwari-origins.ts");
  const journey = await loadTs("lib/content/journey-film.ts");
  assert.equal(origins.film.caption, "The Marwar Journey · The Gate · Black Stallion.");
  assert.doesNotMatch(origins.film.caption, /seconds|BSAH/);
  for (const src of [origins.film.desktop, origins.film.mobile, journey.journeyFilm.desktop, journey.journeyFilm.mobile]) {
    assert.match(src, /marwar-journey-v5/);
    assert.ok(existsSync(path.join(root, "public", src.replace(/^.*?\/video\//, "video/"))), src);
  }
  assert.equal(journey.journeyFilm.music.title, "Desert Rajasthan Folk Music");
  assert.match(await read("public/audio/LICENSES.md"), /v5[\s\S]*Desert Rajasthan Folk Music/);
});

const removed = [
  /Artistic reconstruction/i, /Artistic interpretation/i, /An imagined/, /AI-generated/, /AI placeholder/, /generated imagery/,
  /Scientific motion study/, /NOT A SCIENTIFIC CLAIM/, /none of them is a historical record/, /people and horses are fictional/,
];
const visible = [
  "components/sections/marwar-history/MarwarStory.tsx", "lib/content/history/marwar.ts", "lib/content/history/marwar-archive.ts",
  "components/history-scroll/Scene.tsx", "lib/content/history/india.ts", "lib/content/history/world.ts", "lib/content/history/alexander.ts",
  "lib/content/marwari-journey.ts", "lib/content/desert-ancestry.ts", "lib/content/campaign.ts", "components/sections/campaign/CampaignSections.tsx",
  "components/sections/cadets/CadetScenes.tsx", "components/sections/cadets/UniformCollection.tsx", "components/sections/cadets/UniformGallery.tsx",
  "components/sections/cadets/UniformViewer.tsx", "components/sections/stride/MovementLab.tsx", "app/journal/page.tsx", "lib/content/lineage-film.ts",
  "lib/content/worlds.ts", "lib/content/marwari-editorial.ts",
];

test("no 'reconstruction / imagined / AI-generated' labels in the copy visitors see", async () => {
  for (const file of visible) {
    const src = (await read(file)).split("\n").filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join("\n");
    for (const re of removed) assert.doesNotMatch(src, re, `${file}: ${re}`);
  }
});

test("the archive's real photographs and period paintings keep their credits", async () => {
  const story = await read("components/sections/marwar-history/MarwarStory.tsx");
  assert.match(story, /data-kind="photograph">Archive photograph/);
  assert.match(story, /data-kind="painting">Period painting/);
  assert.match(story, /Every picture, credited\./);
  const marwar = await loadTs("lib/content/history/marwar.ts");
  assert.match(marwar.page.note, /genuine records, credited in full/);
  assert.match(marwar.page.note, /colour plates were painted for this page/);
  // a painted officer never reads as the real Sir Pratap Singh: the caption points to his own photographs
  assert.match(marwar.scenes.commander.caption, /Sir Pratap Singh's own photographs/);
  // the Haifa plate keeps the claims-ledger line: no breed is claimed for Haifa
  assert.match(marwar.scenes.lancers.caption, /not the breed/);
  // the treaty plate does not stage the signing it then says happened elsewhere
  assert.doesNotMatch(marwar.scenes.arrival.caption, /receives/);
});

test("the curriculum stamps are the academy's crest stamp, pressed one after another", async () => {
  const src = await read("components/sections/curriculum/CurriculumScenes.tsx");
  const block = src.slice(src.indexOf("export function ThreeStamps"), src.indexOf("export function DisciplineActionGallery"));
  assert.match(block, /<AcademyStamp/);
  assert.ok(block.includes("pressed={(reduced && inView ? assessment.length : pressed) > i}"), "pressed in turn (all at once under reduced motion)");
  assert.doesNotMatch(block, /border-dashed/);
});

test("/about shows the flat logo; the 3D emblem is gone", async () => {
  const about = await read("app/about/page.tsx");
  assert.doesNotMatch(about, /asset\("\/models\/bsah-emblem\.glb"\)/);
  assert.match(about, /<CrestMark size="lg"/);
  assert.ok(!existsSync(path.join(root, "public/models/bsah-emblem.glb")));
});

test("Chapter 06 carries the horse-roads chart, drawn in code with clean names", async () => {
  const page = await read("app/horses-of-india-and-the-world/page.tsx");
  assert.match(page, /<TradeRouteMap \/>/);
  const map = await read("components/sections/chapters/TradeRouteMap.tsx");
  for (const name of ["Arabia", "Arabian Sea", "Sindh", "Gujarat", "Marwar", "Kabul", "Qandahar"]) assert.match(map, new RegExp(`text: "${name}"`));
  assert.match(map, /useTransform\(progress, r\(from, to\)/, "scroll ranges go through r()");
  // 2 Dec 2026 (owner): a dhow on each sea road
  assert.equal((map.match(/<Ship d=\{SEA\[\d\]\}/g) ?? []).length, 2);
  const chapters = await loadTs("lib/content/chapters.ts");
  assert.equal(chapters.horsesOfIndiaAndTheWorld.roads.routes.length, 3);
});

test("the Pushkar Fair: a Chapter 06 sub-page in the Archive menu and the sitemap, linked from the India scroll", async () => {
  const site = await loadTs("lib/content/site.ts");
  assert.ok(site.subpages.some((s) => s.href === "/history/pushkar" && s.chapter === "/horses-of-india-and-the-world"));
  assert.match(await read("lib/content/site.ts"), /"\/history\/india", "\/history\/world", "\/history\/pushkar"/);
  assert.match(await read("app/sitemap.ts"), /"\/history\/pushkar"/);
  const india = await loadTs("lib/content/history/india.ts");
  const scene = india.india.chapters.flatMap((c) => c.scenes).find((s) => s.id === "IN09");
  assert.equal(scene.more.href, "/history/pushkar");
  const pushkar = await loadTs("lib/content/pushkar.ts");
  assert.equal(pushkar.pushkar.sections.length, 4);
  assert.match(pushkar.pushkar.qualification, /poorly documented/);
  assert.doesNotMatch(JSON.stringify(pushkar.pushkar), /temple|idol|sacred/i);
});
