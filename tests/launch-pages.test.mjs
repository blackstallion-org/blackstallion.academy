// Lane 5 (8 Dec 2026): what a visitor reads on /app and on a passport whose registry is not switched on yet.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");

test("/app is honest: coming soon, what it will do, no store links, no sign-up the privacy notice does not cover", async () => {
  const { app } = await loadTs("lib/content/app.ts");
  assert.equal(app.status, "Coming soon");
  assert.match(app.availability, /not in the App Store or Google Play yet/);
  assert.ok(app.willDo.length >= 3);
  const scenes = await read("components/sections/app/AppScenes.tsx") + (await read("components/sections/app/PhoneShowcase.tsx"));
  assert.doesNotMatch(scenes, /apps\.apple\.com|play\.google\.com|LeadForm/, "no store links and no update list");
  assert.doesNotMatch(JSON.stringify(app), /Every screen below is sample data/);
});

test("a printed passport scanned before the registry is on gets a calm page with one thing to do and a person to ask", async () => {
  const src = await read("app/p/[token]/page.tsx");
  const block = src.slice(src.indexOf('case "unconfigured"'), src.indexOf('case "busy"'));
  assert.match(block, /nothing more to do today/);
  assert.match(block, /Keep the printed passport safe/);
  assert.match(block, /parents@blackstallion\.academy/);
  assert.doesNotMatch(block, /registry|database|error|not connected/i, "no technical or alarming words");
});
