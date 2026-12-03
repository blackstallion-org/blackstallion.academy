// "Across the sea lanes" (owner, 2 Dec 2026): Desert Ancestry scene 02 is a 24 s film of an antique chart with its own song, played once
// to the end, holding the curtain while it plays.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFileSync(path.join(root, p), "utf8");

test("scene 02 plays the sea-lanes film; the four photographs stay; every file ships", async () => {
  const d = await loadTs("lib/content/desert-ancestry.ts");
  assert.equal(d.ancestryScenes.length, 5);
  const s2 = d.ancestryScenes[1];
  assert.equal(s2.art, "sea-lanes-film");
  assert.equal(s2.film, d.seaLanesFilm);
  assert.equal(s2.title, "Across the sea lanes.");
  assert.match(s2.line, /Across ancient sea lanes and Silk Road trails, the desert bloodline reached Indian shores\./);
  for (const f of [d.seaLanesFilm.wide, d.seaLanesFilm.tall, d.seaLanesFilm.posterWide, d.seaLanesFilm.posterTall]) {
    assert.ok(existsSync(path.join(root, "public", f.replace(/^.*?\/(video\/)/, "$1"))), f);
  }
});

// ffprobe reads the films' streams; CI installs ffmpeg (.github/workflows/ci.yml). Without it that check skips, saying so.
const hasFfprobe = spawnSync("ffprobe", ["-version"]).status === 0;

test("the films are within their weight budgets", () => {
  for (const [f, mb] of [["sea-lanes.mp4", 6], ["sea-lanes-tall.mp4", 3.5]]) {
    assert.ok(statSync(path.join(root, "public/video", f)).size < mb * 1024 * 1024, `${f} under ${mb} MB`);
  }
});

test("the films are 24 s with sound", { skip: !hasFfprobe && "ffprobe not installed" }, () => {
  for (const f of ["sea-lanes.mp4", "sea-lanes-tall.mp4"]) {
    const file = path.join(root, "public/video", f);
    const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,duration", "-of", "csv=p=0", file], { encoding: "utf8" });
    assert.match(out, /audio,2[34]\./, `${f} carries its song`);
    assert.match(out, /video,2[34]\./);
  }
});

test("the player: no download until Play, plays once, holds the curtain, pauses off screen, offers Skip", () => {
  const src = read("components/sections/legend/SeaLanesFilm.tsx");
  for (const s of ['preload="none"', "onPlayingChange", "IntersectionObserver", "Skip to the end of the film", "onEnded", "Play the crossing"]) assert.ok(src.includes(s), s);
  assert.doesNotMatch(src, /\bloop\b/, "it plays once");
  assert.doesNotMatch(src, /autoPlay|autoplay/i);
  const curtain = read("components/motion/fx/CurtainChapters.tsx");
  assert.match(curtain, /hold\.current = i/);
  assert.match(curtain, /if \(hold\.current !== null\) return;/, "scrolling cannot move the frame on while the film plays");
  assert.match(curtain, /aria-hidden=\{hasFilm \? undefined : true\}/, "a stage with controls is not hidden from assistive tech");
});

test("the chart is rendered from a script, the song and paper are credited, and the painted version has its prompt", () => {
  assert.ok(existsSync(path.join(root, "scripts/sea-lanes/chart.html")) && existsSync(path.join(root, "scripts/sea-lanes/render.mjs")));
  assert.match(read("public/audio/LICENSES.md"), /Across the sea lanes[\s\S]*Sovereign of the Marwar/);
  assert.match(read("components/site/Footer.tsx"), /Sea lanes film/);
  const jobs = JSON.parse(read("scripts/gemini-jobs.json")).jobs;
  assert.ok(jobs.some((j) => j.id === "map-antique-base" && /no text/i.test(j.prompt)));
  assert.match(read("docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md"), /### 49 · `map-antique-base`/);
});
