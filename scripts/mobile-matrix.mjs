// Phone layout matrix (4 Dec 2026): opens every public route at six phone and tablet sizes and reports layout bugs a visitor would
// see: sideways scroll, elements wider than the screen, text under the fixed header, tap targets that are too small, form fields that
// make iOS zoom (font below 16 px), broken images, films that cannot play inline, and page errors.
// Only Chromium is installed here, so the iPhone rows use the iPhone's screen size, pixel ratio, touch and user agent in Chromium:
// they catch layout bugs, not Safari engine bugs.
//   npx next start -p 3100 &   node scripts/mobile-matrix.mjs [--out file.json] [--routes /,/vote] [--shots dir]
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let chromium, devices;
try { ({ chromium, devices } = require("playwright")); } catch { ({ chromium, devices } = require("/opt/node22/lib/node_modules/playwright")); }

const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : fallback; };
const BASE = arg("--base", "http://localhost:3100");
const sitemap = [...new Set([...readFileSync("app/sitemap.ts", "utf8").matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]))];
const ROUTES = (arg("--routes", null)?.split(",")) ?? [...sitemap, "/p/BSAH-DEMO-26-AAAA"];
const SHOTS = arg("--shots", null);
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const DEVICES = [
  ["small-android-320", { viewport: { width: 320, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: devices["Galaxy S9+"].userAgent }],
  ["iphone-se-375", devices["iPhone SE"]],
  ["iphone-14-390", devices["iPhone 14"]],
  ["pixel-7-412", devices["Pixel 7"]],
  ["iphone-14-pro-max-430", devices["iPhone 14 Pro Max"]],
  ["ipad-mini-768", devices["iPad Mini"]],
].map(([name, d]) => [name, { ...d, defaultBrowserType: undefined }]);

const browser = await chromium.launch();
const findings = [];
for (const [device, spec] of DEVICES) {
  const context = await browser.newContext(spec);
  await context.addInitScript(() => { sessionStorage.setItem("bsah-loaded", "1"); sessionStorage.setItem("bsah-intro-seen", "1"); });
  const page = await context.newPage();
  let errors = [];
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 140)));
  for (const route of ROUTES) {
    errors = [];
    try { await page.goto(BASE + route, { waitUntil: "load", timeout: 60000 }); } catch { findings.push({ device, route, kind: "load-timeout", detail: "" }); continue; }
    const H = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += 800) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(25); }
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(350);
    const r = await page.evaluate(() => {
      const W = innerWidth;
      const out = [];
      const name = (el) => (el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className ? "." + el.className.split(/\s+/).slice(0, 2).join(".") : "")).slice(0, 80);
      const visible = (el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.05 && b.width > 0 && b.height > 0; };
      if (document.documentElement.scrollWidth > W + 1) {
        // the widest offenders that are not inside a deliberate horizontal scroller
        const wide = [...document.querySelectorAll("body *")].filter((el) => {
          const b = el.getBoundingClientRect();
          if (b.right <= W + 1 || !visible(el)) return false;
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === "auto" || o === "scroll" || o === "hidden" || o === "clip") return false; }
          return true;
        }).slice(0, 3).map(name);
        out.push(["sideways-scroll", `page is ${document.documentElement.scrollWidth}px wide on a ${W}px screen: ${wide.join(" | ")}`]);
      }
      // text clipped by its own box (one-line labels cut off)
      const clipped = [...document.querySelectorAll("h1,h2,h3,button,a,.label")].filter((el) => visible(el) && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== "visible" && el.clientWidth > 0 && (el.innerText || "").trim().length > 0).slice(0, 4).map((el) => `${name(el)} "${(el.innerText || "").trim().slice(0, 30)}"`);
      if (clipped.length) out.push(["clipped-text", clipped.join(" | ")]);
      // tap targets
      const small = [...document.querySelectorAll("a[href],button,select,input:not([type=hidden]),[role=button],[role=tab]")].filter((el) => {
        if (!visible(el) || el.closest("[aria-hidden=true]") || el.classList.contains("sr-only")) return false;
        const b = el.getBoundingClientRect();
        if (b.width < 1 || b.top < -5000) return false;
        const inline = getComputedStyle(el).display === "inline" && el.closest("p,li,figcaption,span,dd,td");
        return !inline && (b.height < 32 || b.width < 32);
      });
      if (small.length) out.push(["small-tap-target", `${small.length} under 32 px: ` + small.slice(0, 4).map((el) => { const b = el.getBoundingClientRect(); return `${name(el)} ${Math.round(b.width)}x${Math.round(b.height)}`; }).join(" | ")]);
      // iOS zooms the page when a focused field's font is under 16 px
      const zoom = [...document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea")].filter((el) => visible(el) && parseFloat(getComputedStyle(el).fontSize) < 16);
      if (zoom.length) out.push(["ios-input-zoom", `${zoom.length} field(s) under 16 px: ` + zoom.slice(0, 3).map((el) => `${name(el)} ${getComputedStyle(el).fontSize}`).join(" | ")]);
      const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.currentSrc);
      if (broken.length) out.push(["broken-image", broken.slice(0, 3).map((i) => i.currentSrc.split("/").pop()).join(" | ")]);
      const vids = [...document.querySelectorAll("video")].filter((v) => !v.playsInline);
      if (vids.length) out.push(["video-not-inline", `${vids.length} video(s) without playsinline (iPhone opens them full screen)`]);
      // the first heading must clear the fixed header (64 px on phones)
      const h1 = document.querySelector("main h1, h1");
      if (h1 && visible(h1)) { const top = h1.getBoundingClientRect().top; if (top < 64 && top > -1) out.push(["under-header", `h1 starts at ${Math.round(top)} px, under the 64 px header`]); }
      if (!document.querySelector('meta[name=viewport]')?.content.includes("width=device-width")) out.push(["viewport-meta", "missing width=device-width"]);
      return out;
    });
    for (const [kind, detail] of r) findings.push({ device, route, kind, detail });
    for (const e of errors) findings.push({ device, route, kind: "page-error", detail: e });
    if (SHOTS && r.some(([k]) => k === "sideways-scroll" || k === "under-header")) await page.screenshot({ path: `${SHOTS}/${device}${route.replace(/\//g, "_") || "_home"}.png` });
  }
  await context.close();
  console.log(device, "done:", findings.filter((f) => f.device === device).length, "findings");
}
await browser.close();
const byKind = {};
for (const f of findings) (byKind[f.kind] ??= []).push(f);
for (const [kind, list] of Object.entries(byKind)) {
  console.log(`\n== ${kind}: ${list.length}`);
  const seen = new Set();
  for (const f of list) { const key = f.route + "|" + f.detail.slice(0, 60); if (seen.has(key)) continue; seen.add(key); console.log(`  ${f.route} [${list.filter((x) => x.route === f.route && x.detail.slice(0, 60) === f.detail.slice(0, 60)).map((x) => x.device.split("-").pop()).join(",")}] ${f.detail.slice(0, 230)}`); }
}
const out = arg("--out", null);
if (out) writeFileSync(out, JSON.stringify({ when: new Date().toISOString(), findings }, null, 1) + "\n");
