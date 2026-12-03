// Pictures behind text (owner, 1 Dec 2026): lib/content/backdrops.ts slots, their files, their Gemini jobs and where they are wired.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");
const b = await loadTs("lib/content/backdrops.ts");
const jobs = JSON.parse(await read("scripts/gemini-jobs.json")).jobs;
const jobByOut = new Map(jobs.map((j) => [j.out, j]));
const painted = Object.entries(b.painted);
const dither = Object.entries(b.quotePictures);

test("every slot has a Gemini job that ships to its file", () => {
  for (const [, s] of painted) assert.ok(jobByOut.has(`public/images/backdrops/${s.slug}.webp`), `job for painted ${s.slug}`);
  for (const [, s] of dither) assert.ok(jobByOut.has(`public/images/backdrops/dither/${s.slug}.webp`), `job for dither ${s.slug}`);
  assert.ok(jobByOut.has(`public/images/backdrops/${b.mapTexture.slug}.webp`), "job for the chart paper");
});

test("a ready slot has its WebP and AVIF; a delivered file has its slot switched on", () => {
  for (const [, s] of painted) {
    const webp = path.join(root, `public/images/backdrops/${s.slug}.webp`);
    if (s.ready) {
      assert.ok(existsSync(webp) && existsSync(webp.replace(/\.webp$/, ".avif")), `${s.slug} files`);
    } else {
      assert.ok(!existsSync(webp), `${s.slug} is delivered: set ready: true`);
    }
  }
  for (const [, s] of dither) {
    const webp = path.join(root, `public/images/backdrops/dither/${s.slug}.webp`);
    if (s.ready) assert.ok(existsSync(webp), `${s.slug} file`);
    else assert.ok(!existsSync(webp), `${s.slug} is delivered: set ready: true`);
  }
  const folder = path.join(root, "public/images/backdrops");
  if (existsSync(folder)) {
    const known = new Set([...painted.map(([, s]) => s.slug), b.mapTexture.slug]);
    for (const f of readdirSync(folder).filter((f) => f.endsWith(".webp"))) assert.ok(known.has(f.replace(/\.webp$/, "")), `unexpected ${f}`);
  }
});

test("slugs are unique; no page carries more than four painted sections", () => {
  const slugs = [...painted.map(([, s]) => s.slug), ...dither.map(([, s]) => `dither/${s.slug}`)];
  assert.equal(new Set(slugs).size, slugs.length);
  const perRoute = {};
  for (const [, s] of painted) perRoute[s.route] = (perRoute[s.route] ?? 0) + 1;
  for (const [route, n] of Object.entries(perRoute)) assert.ok(n <= 4, `${route} has ${n}`);
});

test("every slot is delivered (owner, 1 Dec 2026) and renders its own picture; interims are never repeated", () => {
  for (const [id, s] of painted) {
    assert.equal(s.ready, true, `${id} delivered`);
    assert.ok(b.paintedFor(id)?.webp.endsWith(`/images/backdrops/${s.slug}.webp`), id);
  }
  for (const [id, s] of dither) {
    assert.equal(s.ready, true, `${id} delivered`);
    assert.ok(b.quotePictureFor(id)?.src.endsWith(`/images/backdrops/dither/${s.slug}.webp`), id);
  }
  assert.equal(b.mapTexture.ready, true);
  const interims = dither.map(([, s]) => s.interim).filter(Boolean);
  assert.equal(new Set(interims).size, interims.length, "no interim picture is used twice");
});

test("a dither interim is never a picture its own page already shows", async () => {
  const pageSources = {
    "/parents": ["app/parents/page.tsx", "components/sections/parents/ParentScenes.tsx", "lib/content/parents.ts"],
    "/tournaments": ["app/tournaments/page.tsx", "components/sections/tournaments/TournamentScenes.tsx"],
    "/cadets": ["app/cadets/page.tsx", "components/sections/cadets/CadetScenes.tsx"],
    "/curriculum": ["app/curriculum/page.tsx", "components/sections/curriculum/CurriculumScenes.tsx", "lib/content/curriculum.ts"],
    "/fleet": ["app/fleet/page.tsx", "components/sections/fleet/FleetScenes.tsx"],
    "/why": ["app/why/page.tsx", "components/sections/why/WhyScenes.tsx"],
  };
  for (const [, s] of dither) {
    if (!s.interim || !pageSources[s.route]) continue;
    const src = (await Promise.all(pageSources[s.route].map(read))).join("\n");
    assert.ok(!new RegExp(`["']${s.interim}["']`).test(src), `${s.route} already shows ${s.interim}`);
  }
});

test("every scrim exists, phones get a full scrim, and painted sections lift their labels to AA", async () => {
  const css = await read("app/globals.css");
  for (const [, s] of painted) assert.ok(css.includes(`.painted-scrim-${s.scrim} {`), `scrim ${s.scrim}`);
  assert.match(css, /@media \(max-width: 47\.99rem\) \{\s*\.painted-scrim-left,\s*\.painted-scrim-right \{/);
  // unlayered, so it wins over .tone-photo's bronze and grey (measured 1 Dec 2026: every text ≥ 5.9:1, large ≥ 3.7:1)
  const lift = css.slice(css.indexOf(".painted.tone-photo {"));
  assert.ok(css.indexOf(".painted.tone-photo {") < css.indexOf("@layer base"), "the lift sits outside the layers");
  assert.match(lift, /--color-brass: var\(--color-gold\);\s*--color-dust: var\(--color-sand\);/);
});

test("the Desert Ancestry panel is no longer a dither slot: it plays the owner's gallop film (2 Dec 2026)", async () => {
  assert.equal(b.quotePictures["desert-ancestry"], undefined);
  assert.equal(b.quotePictureFor("desert-ancestry"), null);
  const src = await read("components/sections/legend/DesertAncestry.tsx");
  assert.match(src, /<GallopPanel film=\{gallopFilm\}/);
  assert.doesNotMatch(src, /quotePictureFor|DitherBackdrop|ArabianPanel/);
});

test("each painting's prompt leaves the dark side where the section sets its text", () => {
  for (const [, s] of painted) {
    const job = jobByOut.get(`public/images/backdrops/${s.slug}.webp`);
    if (s.scrim === "right") assert.equal(job.suffix, "paintedLeft", `${s.slug}: text on the right, subject on the left`);
    if (s.scrim === "left") assert.equal(job.suffix, "painted", `${s.slug}: text on the left, subject on the right`);
  }
});

test("every painted slot is wired to its section", async () => {
  const sources = (
    await Promise.all(
      [
        "components/sections/home/HomeDifference.tsx", "components/sections/about/MandateKineticStage.tsx", "components/sections/safety/SafetyKineticStage.tsx",
        "components/sections/legend/MarwariOrigins.tsx", "components/sections/why/WhyScenes.tsx", "components/sections/tournaments/TournamentScenes.tsx",
        "components/sections/fleet/WelfareEthics.tsx", "app/cadets/page.tsx", "app/director/page.tsx", "app/stpci/page.tsx",
        "components/sections/app/AppScenes.tsx", "app/journal/page.tsx", "components/history-scroll/HistoryPages.tsx",
      ].map(read),
    )
  ).join("\n");
  for (const [id] of painted) assert.ok(sources.includes(`"${id}"`), `${id} is used by a section`);
});

test("the quotations show their still picture from the slots, with no pixel effect (owner, 3 Dec 2026)", async () => {
  const replay = await read("components/motion/ReplayHeadline.tsx");
  assert.match(replay, /quotePictureFor\(id\)/);
  const why = await read("components/sections/why/WhyScenes.tsx");
  assert.match(why, /quotePictureFor\("why-anchor"\)/);
  for (const src of [replay, why]) assert.doesNotMatch(src, /DitherBackdrop|<canvas/);
  for (const f of ["components/motion/fx/DitherBackdrop.tsx", "lib/motion/dither.ts"]) assert.equal(existsSync(path.join(root, f)), false, `${f} is deleted`);
});
