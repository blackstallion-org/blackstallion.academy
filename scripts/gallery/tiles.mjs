// Deep Zoom pyramid for the Sovereign Gallery (owner, 1 Dec 2026): one DZI from the composed master, plus each artwork's graded
// flat at its own native size, for the viewer to lay over its spot when you zoom in (no detail is ever upscaled).
//   node scripts/gallery/tiles.mjs <compose-out-dir> <public-dir>
import sharp from "sharp";
import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import path from "node:path";

sharp.cache(false);
const [src, dst] = process.argv.slice(2);
rmSync(dst, { recursive: true, force: true });
mkdirSync(path.join(dst, "flats"), { recursive: true });
await sharp(path.join(src, "sovereign-master.png"), { limitInputPixels: false })
  .jpeg({ quality: 84, mozjpeg: true })
  .tile({ size: 510, overlap: 1, layout: "dz" })
  .toFile(path.join(dst, "sovereign"));
for (const f of readdirSync(path.join(src, "flats"))) {
  await sharp(path.join(src, "flats", f)).webp({ quality: 88 }).toFile(path.join(dst, "flats", f.replace(/\.png$/, ".webp")));
}
// the poster the homepage shows before the viewer loads (and instead of it under Data Saver)
const still = sharp(path.join(src, "sovereign-master.png"), { limitInputPixels: false }).resize({ width: 2048 });
await still.clone().webp({ quality: 82 }).toFile(path.join(dst, "sovereign-still.webp"));
await still.clone().avif({ quality: 55, effort: 6 }).toFile(path.join(dst, "sovereign-still.avif"));
const scene = JSON.parse(readFileSync(path.join(src, "scene.json"), "utf8"));
writeFileSync(path.join(dst, "scene.json"), JSON.stringify(scene));
console.log("tiles and", readdirSync(path.join(dst, "flats")).length, "flats ->", dst);
