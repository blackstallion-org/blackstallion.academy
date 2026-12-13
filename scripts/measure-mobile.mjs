// Phone lab measurement (4 Dec 2026): loads each route in Chromium as a mid-range Android phone on slow 4G with a 4x slower CPU and
// records what a first visit costs BEFORE any scroll: LCP, CLS, blocking time, bytes by type, videos fetched, canvases running.
// No Lighthouse in this environment, so the throttling is applied directly over the DevTools protocol (real, not simulated).
//   npm run build && npx next start -p 3100 &
//   node scripts/measure-mobile.mjs [--out docs/mobile-measure.json] [--routes /,/vote] [--runs 2] [--lite]
// "shown" (13 Dec 2026) is when the visitor can see the page: the loader and the opening film have gone (or never came).
// --lite emulates a phone with 2 GB of memory (navigator.deviceMemory = 2), which the site treats as lite mode.
// Lab numbers from a container with no GPU: compare before/after on the same machine, do not read them as field data.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let chromium, devices;
try { ({ chromium, devices } = require("playwright")); } catch { ({ chromium, devices } = require("/opt/node22/lib/node_modules/playwright")); }

const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : fallback; };
const BASE = arg("--base", "http://localhost:3100");
const RUNS = Number(arg("--runs", "2"));
const ROUTES = arg("--routes", "/,/parents,/contact,/curriculum,/cadets,/vote,/p/BSAH-DEMO-26-AAAA,/legend,/journal,/anatomy,/history/marwar,/why,/schools").split(",");
// Lighthouse's "slow 4G" as applied throttling: 1.6 Mbit/s down, 750 kbit/s up, 150 ms round trip; CPU 4x slower.
const NET = { offline: false, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8, latency: 150 };
const CPU = 4;
const LITE = process.argv.includes("--lite");
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor((s.length - 1) / 2)]; };

async function measure(browser, route) {
  const context = await browser.newContext({ ...devices["Pixel 7"] });
  const page = await context.newPage();
  // a first visit: the loader and the intro film are part of the cost on "/", so nothing is skipped here
  if (LITE) await page.addInitScript(() => { Object.defineProperty(Navigator.prototype, "deviceMemory", { get: () => 2, configurable: true }); });
  await page.addInitScript(() => {
    window.__m = { lcp: 0, lcpEl: "", cls: 0, tbt: 0, long: 0, gone: -1 };
    addEventListener("bsah:loader-gone", () => { if (window.__m.gone < 0) window.__m.gone = performance.now(); });
    // The head script decides before first paint; read its decision then (the loader component may change the marks later).
    document.addEventListener("DOMContentLoaded", () => { const d = document.documentElement.dataset; window.__m.skipped = d.bsahLoaded === "1" && !d.bsahIntro; });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__m.lcp = e.startTime; window.__m.lcpEl = (e.element?.tagName || "") + (e.url ? " " + e.url.split("/").pop().slice(0, 60) : ""); } }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__m.long++; window.__m.tbt += Math.max(0, e.duration - 50); } }).observe({ type: "longtask", buffered: true });
  });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", NET);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: CPU });
  const reqs = new Map();
  cdp.on("Network.responseReceived", (e) => reqs.set(e.requestId, { url: e.response.url, type: e.type, mime: e.response.mimeType, bytes: 0 }));
  cdp.on("Network.loadingFinished", (e) => { const r = reqs.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
  cdp.on("Network.dataReceived", (e) => { const r = reqs.get(e.requestId); if (r && !r.done) r.partial = (r.partial || 0) + e.encodedDataLength; });
  const t0 = Date.now();
  let loadMs = null;
  try { await page.goto(BASE + route, { waitUntil: "load", timeout: 90000 }); loadMs = Date.now() - t0; } catch { loadMs = -1; }
  await page.waitForTimeout(6000); // settle: late images, films that start by themselves
  const m = await page.evaluate(() => ({
    ...window.__m,
    fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0,
    lite: document.documentElement.dataset.lite === "1",
    canvases: document.querySelectorAll("canvas").length,
    videos: [...document.querySelectorAll("video")].map((v) => ({ src: (v.currentSrc || v.src).split("/").pop(), preload: v.preload, paused: v.paused, inView: v.getBoundingClientRect().top < innerHeight })),
    dom: document.querySelectorAll("*").length,
  }));
  const list = [...reqs.values()].map((r) => ({ ...r, bytes: r.bytes || r.partial || 0 }));
  const kind = (r) => (r.type === "Script" ? "js" : r.type === "Stylesheet" ? "css" : r.type === "Font" ? "font" : r.type === "Image" ? "img" : r.type === "Media" ? "media" : r.type === "Document" ? "doc" : "other");
  const bytes = {};
  for (const r of list) bytes[kind(r)] = (bytes[kind(r)] || 0) + r.bytes;
  const total = Object.values(bytes).reduce((a, b) => a + b, 0);
  const big = list.filter((r) => r.bytes > 150 * 1024).sort((a, b) => b.bytes - a.bytes).slice(0, 8).map((r) => `${Math.round(r.bytes / 1024)} KB ${kind(r)} ${r.url.split("/").pop().split("?")[0].slice(0, 70)}`);
  await context.close();
  const shown = m.skipped ? Math.round(m.fcp) : Math.round(m.gone);
  return { route, loadMs, shown, lite: m.lite, fcp: Math.round(m.fcp), lcp: Math.round(m.lcp), lcpEl: m.lcpEl, cls: +m.cls.toFixed(3), tbt: Math.round(m.tbt), longTasks: m.long, requests: list.length, totalKB: Math.round(total / 1024), kb: Object.fromEntries(Object.entries(bytes).map(([k, v]) => [k, Math.round(v / 1024)])), canvases: m.canvases, videos: m.videos, dom: m.dom, big };
}

const browser = await chromium.launch();
const results = [];
for (const route of ROUTES) {
  const runs = [];
  for (let i = 0; i < RUNS; i++) runs.push(await measure(browser, route));
  const pick = runs.find((r) => r.lcp === median(runs.map((x) => x.lcp))) ?? runs[0];
  pick.tbt = median(runs.map((r) => r.tbt));
  pick.shown = median(runs.map((r) => r.shown));
  results.push(pick);
  console.log(`${route.padEnd(24)} shown ${String(pick.shown).padStart(6)} ms${pick.lite ? " (lite)" : ""}  LCP ${String(pick.lcp).padStart(6)} ms  FCP ${String(pick.fcp).padStart(5)}  TBT ${String(pick.tbt).padStart(5)}  CLS ${pick.cls}  ${String(pick.totalKB).padStart(6)} KB (js ${pick.kb.js ?? 0}, img ${pick.kb.img ?? 0}, media ${pick.kb.media ?? 0}, font ${pick.kb.font ?? 0})  req ${pick.requests}  canvas ${pick.canvases}  video ${pick.videos.length}`);
}
await browser.close();
const out = arg("--out", null);
if (out) writeFileSync(out, JSON.stringify({ when: new Date().toISOString(), net: "1.6 Mbit/s, 150 ms RTT", cpu: `${CPU}x`, device: LITE ? "Pixel 7 (Chromium), 2 GB emulated" : "Pixel 7 (Chromium)", results }, null, 1) + "\n");
