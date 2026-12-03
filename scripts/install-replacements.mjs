// Installs the owner's replacement images of 2 Dec 2026 (bsah-replacement-images-17.zip plus two pasted pictures).
//
//   node scripts/install-replacements.mjs <dir-of-originals>
//
// <dir-of-originals> holds the files named below (PNG or WebP). Each one has Gemini's sparkle reversed (the mark is a fixed 48 px
// square 96 px in from the bottom-right corner, at every export size; its opacity is fitted per image: scripts/gemini-unmark.py --fit), is cut to a long edge of at most 2048 px and
// written as WebP q82 plus an AVIF twin. Every replacement gets a NEW file name, so a cached old file can never show.
// `out` is relative to public/. `blur` also writes <out>-blur.webp, a 48 px copy that StoryPoster blows up and blurs behind a portrait painting.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sharp = createRequire(path.join(root, "package.json"))("sharp");

export const REPLACEMENTS = [
  { from: "peg-1-approach", out: "media/peg-approach-v2" },
  { from: "peg-2-align", out: "media/peg-align-v2" },
  { from: "peg-3-lift", out: "media/peg-lift-v2" },
  { from: "peg-4-carry", out: "media/peg-carry-v2" },
  { from: "cctv-1-shoorveer", out: "media/cctv-shoorveer" },
  { from: "cctv-2-ranbanka", out: "media/cctv-ranbanka" },
  { from: "cctv-3-zilzal", out: "media/cctv-zilzal" },
  { from: "cctv-4-gajraj", out: "media/cctv-gajraj" },
  { from: "stalls-1-exterior", out: "media/stalls-exterior" },
  { from: "stalls-2-interior", out: "media/stalls-interior" },
  { from: "poster-india-v3", out: "images/history/india/poster-v3", blur: true },
  { from: "poster-world-v3", out: "images/history/world/poster-v3", blur: true },
  { from: "equipment-cavalry-saddle", out: "images/equipment/cavalry-saddle-v2" },
  { from: "equipment-stirrups-stainless", out: "images/equipment/stirrups-stainless" },
  { from: "fleet-shoorveer-blaze", out: "images/fleet/portraits/shoorveer-v2" },
  // the two pictures pasted into the chat (owner's choice over the ZIP's curriculum-formation and lore-hair-whorls)
  { from: "pasted-curriculum-formation", out: "media/curr-formation-v2" },
  { from: "pasted-lore-hair-whorls", out: "media/journal-whorl-v2" },
  // 3 Dec 2026 (owner, two more pictures pasted into the chat): the white-shirt cadet on the home page is replaced. Install with
  //   node scripts/install-replacements.mjs <dir> pasted-home-door pasted-home-circuit
  { from: "pasted-home-door", out: "media/school-partnership-v2" },
  { from: "pasted-home-circuit", out: "media/bg-charge-v2" },
];

const dir = process.argv[2];
if (!dir) throw new Error("usage: node scripts/install-replacements.mjs <dir-of-originals> [name ...]");
// Names after the directory install only those entries (a later batch); none installs the whole table.
const only = process.argv.slice(3);
const todo = only.length ? REPLACEMENTS.filter((r) => only.includes(r.from)) : REPLACEMENTS;
if (only.length && todo.length !== only.length) throw new Error(`unknown name in: ${only.join(", ")}`);
const files = readdirSync(dir);
const work = mkdtempSync(path.join(tmpdir(), "replacements-"));
try {
  // 1 · to PNG, then reverse the sparkle in place
  const raw = path.join(work, "raw");
  const clean = path.join(work, "clean");
  execFileSync("mkdir", ["-p", raw, clean]);
  for (const r of todo) {
    const file = files.find((f) => f.replace(/\.[a-z]+$/i, "") === r.from);
    if (!file) throw new Error(`missing original: ${r.from}`);
    await sharp(path.join(dir, file)).png().toFile(path.join(raw, `${r.from}.png`));
  }
  execFileSync("python3", [path.join(root, "scripts/gemini-unmark.py"), "--fit", raw, clean], { stdio: "inherit" });
  // 2 · ship
  for (const r of todo) {
    const src = path.join(clean, `${r.from}.png`);
    const target = path.join(root, "public", r.out);
    const img = sharp(src).resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true });
    const info = await img.clone().webp({ quality: 82, effort: 6 }).toFile(`${target}.webp`);
    await img.clone().avif({ quality: 55, effort: 4, chromaSubsampling: "4:2:0" }).toFile(`${target}.avif`);
    console.log(`${r.out}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
    if (r.blur) {
      const b = await sharp(src).resize({ width: 48 }).blur(1.2).webp({ quality: 60, effort: 6 }).toFile(`${target}-blur.webp`);
      console.log(`${r.out}-blur.webp ${b.width}x${b.height} ${b.size} B`);
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
