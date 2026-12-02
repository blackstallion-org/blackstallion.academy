// Renders the "Across the sea lanes" film (Desert Ancestry scene 02, owner's brief 2 Dec 2026) from scripts/sea-lanes/chart.html.
//
//   node scripts/sea-lanes/render.mjs --score <audio file> [--start 10] [--out public/video] [--only wide|tall] [--still 19.5]
//
// The chart is a pure function of time (window.seek(t)), so every frame is exact: this script steps it at 30 fps in headless Chromium,
// pipes the JPEG frames to ffmpeg and puts the score under them. Needs Playwright (BSAH_PLAYWRIGHT_MODULE=/path/to/playwright if it is
// not installed here) and ffmpeg 6+. --still writes one poster frame and nothing else.
//
// Writes, in --out: sea-lanes.mp4 (1600x900), sea-lanes-poster.jpg, sea-lanes-tall.mp4 (864x1080, for phones), sea-lanes-tall-poster.jpg.
// The wide and the tall file are the same chart seen through a wide and a tall window; the camera follows the crossing in both.
import { spawn, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const SCORE = arg("--score");
const START = Number(arg("--start", 10));
const OUT = path.resolve(root, arg("--out", "public/video"));
const ONLY = arg("--only");
const STILL = arg("--still");
const FPS = 30;
const DURATION = 24;

const require = createRequire(import.meta.url);
async function loadPlaywright() {
  for (const id of [process.env.BSAH_PLAYWRIGHT_MODULE, "playwright", "/opt/npm-tools/node_modules/playwright"].filter(Boolean)) {
    try { return require(id); } catch {}
  }
  throw new Error("Playwright not found. Set BSAH_PLAYWRIGHT_MODULE to an installed playwright package.");
}
const { chromium } = await loadPlaywright();
mkdirSync(OUT, { recursive: true });

// The chart's page, its paper and its fonts are served from disk through Playwright, so nothing needs a server.
const FILES = {
  "/": path.join(here, "chart.html"),
  "/paper.webp": path.join(root, "public/images/backdrops/map-paper.webp"),
};
const mime = { ".html": "text/html", ".webp": "image/webp", ".woff2": "font/woff2" };
async function open(browser, view) {
  const size = view === "tall" ? { width: 864, height: 1080 } : { width: 1600, height: 900 };
  const page = await (await browser.newContext({ viewport: size, deviceScaleFactor: 1 })).newPage();
  await page.route("http://chart.local/**", (route) => {
    const u = new URL(route.request().url());
    const file = u.pathname.startsWith("/fonts/") ? path.join(root, "app/fonts", path.basename(u.pathname)) : FILES[u.pathname];
    if (!file || !existsSync(file)) return route.fulfill({ status: 404 });
    route.fulfill({ body: readFileSync(file), contentType: mime[path.extname(file)] ?? "application/octet-stream" });
  });
  await page.goto(`http://chart.local/?view=${view}`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready === true, null, { timeout: 30000 });
  return page;
}

async function render(browser, view, suffix) {
  const page = await open(browser, view);
  if (STILL) {
    await page.evaluate((t) => window.seek(t), Number(STILL));
    const file = path.join(OUT, `sea-lanes${suffix}-poster.jpg`);
    await page.screenshot({ path: file, type: "jpeg", quality: 90 });
    console.log("poster", file);
    return;
  }
  if (!SCORE) throw new Error("--score <audio file> is required");
  const out = path.join(OUT, `sea-lanes${suffix}.mp4`);
  // The song: DURATION seconds from START, a 2 s fade in and a 3 s fade out, loudness about -16 LUFS (the other films' level).
  const af = `atrim=start=${START}:duration=${DURATION},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=2,afade=t=out:st=${DURATION - 3}:d=3,loudnorm=I=-16:TP=-1.5:LRA=7`;
  const ff = spawn("ffmpeg", [
    "-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-i", SCORE,
    "-af", af, "-t", String(DURATION),
    "-c:v", "libx264", "-preset", "slow", "-crf", view === "tall" ? "24" : "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    "-c:a", "aac", "-b:a", "160k", "-ar", "44100", out,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((res, rej) => { ff.on("close", (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)))); });
  const frames = DURATION * FPS;
  for (let i = 0; i < frames; i++) {
    await page.evaluate((t) => window.seek(t), i / FPS);
    const buf = await page.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (i % 90 === 0) console.log(`${view}: frame ${i}/${frames}`);
  }
  ff.stdin.end();
  await done;
  console.log("film", out);
  await page.evaluate((t) => window.seek(t), 19.5);
  await page.screenshot({ path: path.join(OUT, `sea-lanes${suffix}-poster.jpg`), type: "jpeg", quality: 90 });
}

const browser = await chromium.launch();
try {
  if (ONLY !== "tall") await render(browser, "wide", "");
  if (ONLY !== "wide") await render(browser, "tall", "-tall");
} finally {
  await browser.close();
}
