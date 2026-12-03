// The gallop film (owner, 2 Dec 2026): on /legend it replaces the Arabian dither panel beside the Desert Ancestry narrative. The owner called
// it "the Arabian video horse"; it shows a black horse in harness galloping through a ruined, smoking battlefield, so the words say that.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFileSync(path.join(root, p), "utf8");
const local = (u) => path.join(root, "public", u.replace(/^.*?\/(video\/)/, "$1"));
const { gallopFilm: g } = await loadTs("lib/content/desert-ancestry.ts");
// ffprobe and ffmpeg measure the encoded files; CI installs ffmpeg (.github/workflows/ci.yml). Without them the media checks skip, saying so.
const hasFfmpeg = spawnSync("ffprobe", ["-version"]).status === 0 && spawnSync("ffmpeg", ["-version"]).status === 0;

test("the film's files ship, within their weight budgets", () => {
  for (const [u, kb] of [[g.wide, 5000], [g.phone, 3000], [g.poster, 60]]) {
    assert.ok(existsSync(local(u)), u);
    assert.ok(statSync(local(u)).size <= kb * 1024, `${u} over ${kb} KB`);
  }
});

test("the film carries its sound at about -18 LUFS (the clip arrived at -14), 15 s", { skip: !hasFfmpeg && "ffprobe/ffmpeg not installed" }, () => {
  for (const f of [g.wide, g.phone]) {
    const probe = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,duration", "-of", "csv=p=0", local(f)], { encoding: "utf8" });
    assert.match(probe, /audio,15\./, `${f} has sound`);
    assert.match(probe, /video,15\./);
    const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", local(f), "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" });
    const lufs = Number([...r.stderr.matchAll(/\bI:\s+(-?[\d.]+) LUFS/g)].pop()?.[1]);
    assert.ok(lufs > -19.5 && lufs < -16.5, `${f} is ${lufs} LUFS`);
  }
});

test("the words say what the film shows and never call it Arabian or desert", () => {
  const words = [g.title, g.alt, g.caption].join(" ");
  assert.doesNotMatch(words, /arabian|arabia|desert|marwari|thar/i, "the footage is none of these");
  assert.match(g.alt, /black horse/i);
  assert.match(g.alt, /harness/i);
  assert.match(g.alt, /battlefield/i);
  assert.equal(g.seconds, 15);
});

test("DesertAncestry plays the film in the old panel's place; the dither slot is retired", () => {
  const src = read("components/sections/legend/DesertAncestry.tsx");
  assert.match(src, /<GallopPanel film=\{gallopFilm\}/);
  assert.doesNotMatch(src, /DitherBackdrop|quotePictureFor|ArabianPanel/);
  assert.match(src, /lg:order-first/, "the text stays first on wide screens, the film above it on phones");
});

test("the player: muted loop, loads when near, plays only while seen, sound and pause buttons, held back for reduced motion and Data Saver", () => {
  const src = read("components/sections/legend/GallopPanel.tsx");
  for (const s of ["muted", "loop", "playsInline", 'preload={armed ? "auto" : "none"}', "whenNearViewport", "IntersectionObserver", "visibilitychange", "useReducedMotion", "saveDataMode", "aria-pressed", "Pause the film", "Play the film", "film.phone"]) {
    assert.ok(src.includes(s), s);
  }
  assert.doesNotMatch(src, /\sautoPlay\b/, "playback is driven by the observer, never the attribute");
  // nothing is requested before the client chooses a file and the panel is near, or a press arms it
  assert.match(src, /src=\{armed && file \? file : undefined\}/);
  assert.match(src, /if \(held && !pressed\) return;/);
  // the controls sit at the foot of the panel, never in the top 80 px
  assert.ok(src.includes('className="absolute bottom-3 left-3 flex items-center gap-2'), "controls at the foot, left");
});
