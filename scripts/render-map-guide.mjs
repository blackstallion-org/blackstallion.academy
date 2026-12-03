// Renders the Chapter 06 chart's exact coastline (ARABIA and NORTH from components/sections/legend/AncestryMap.tsx, 1600 × 900,
// 40–80° E, 10–35° N) as a flat two-tone guide: land light, sea dark, no labels. Sent to Gemini as a reference
// (job chapters-horse-roads-relief) so the painted relief map keeps the coastline the routes are drawn on.
//   node scripts/render-map-guide.mjs   writes docs/reference/maps/horse-roads-guide.png
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node22/lib/node_modules/playwright")); }

const src = readFileSync("components/sections/legend/AncestryMap.tsx", "utf8");
const pick = (name) => src.match(new RegExp(`export const ${name} = "([^"]+)"`))[1];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <rect width="1600" height="900" fill="#2f5d66"/>
  <path d="${pick("ARABIA")}" fill="#e6d3a8"/>
  <path d="${pick("NORTH")}" fill="#e6d3a8"/>
</svg>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.setContent(`<body style="margin:0">${svg}</body>`);
await page.screenshot({ path: "docs/reference/maps/horse-roads-guide.png" });
await browser.close();
console.log("wrote docs/reference/maps/horse-roads-guide.png");
