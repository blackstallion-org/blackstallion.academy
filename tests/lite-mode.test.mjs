// Lite mode (13 Dec 2026, owner: faster on Android phones). Slow links (Data Saver, 2G, 3G) and phones with 2 GB of memory or
// less skip the opening loader and film, and the heavy extras hold back. The rule is checked here in both its forms (the
// TypeScript function and the inline expression the <head> scripts use), and the two head scripts are run for real against a
// stand-in browser. Does NOT prove how a real phone behaves: see docs/MOBILE_AUDIT_2026-12-04.md for the real-device checks.
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { loadTs } from "./helpers/load-ts.mjs";

const { isLiteDevice, liteTest } = await loadTs("lib/motion/save-data.ts");
const { buildLoaderBootScript, LOADER_SESSION_KEY } = await loadTs("lib/opening/boot.ts");
const { buildIntroBootScript } = await loadTs("lib/opening/intro-boot.ts");

const CASES = [
  [{}, undefined, false],
  [{ effectiveType: "4g" }, 8, false],
  [{ effectiveType: "4g" }, 4, false],
  [{ effectiveType: "3g" }, 8, true],
  [{ effectiveType: "2g" }, 8, true],
  [{ effectiveType: "slow-2g" }, undefined, true],
  [{ saveData: true, effectiveType: "4g" }, 8, true],
  [{ effectiveType: "4g" }, 2, true],
  [{ effectiveType: "4g" }, 1, true],
  [{ effectiveType: "4g" }, 0, false],
  [undefined, undefined, false],
];

test("the lite rule: Data Saver, 2G or 3G, or 2 GB of memory or less", () => {
  for (const [connection, memory, want] of CASES) assert.equal(isLiteDevice(connection, memory), want, JSON.stringify([connection, memory]));
});

test("the inline expression agrees with the function on every case, and with no navigator at all", () => {
  for (const [connection, memory, want] of CASES) {
    const navigator = { connection, deviceMemory: memory };
    assert.equal(vm.runInNewContext(liteTest, { navigator }), want, JSON.stringify([connection, memory]));
  }
  assert.equal(vm.runInNewContext(liteTest, {}), false);
});

function browser({ connection, deviceMemory, pathname = "/" } = {}) {
  const dataset = {};
  const links = [];
  const store = new Map();
  return {
    dataset,
    links,
    store,
    sandbox: {
      document: {
        documentElement: { dataset, removeAttribute: (k) => delete dataset[k] },
        createElement: () => ({}),
        head: { appendChild: (el) => links.push(el) },
      },
      sessionStorage: { getItem: (k) => store.get(k) ?? null, removeItem: (k) => store.delete(k), setItem: (k, v) => store.set(k, v) },
      localStorage: { removeItem: () => {} },
      matchMedia: () => ({ matches: false }),
      location: { search: "", pathname },
      navigator: { connection, deviceMemory, userAgent: "Mozilla/5.0 (Linux; Android 14) Chrome/130 Mobile" },
      setTimeout: () => 0,
    },
  };
}

test("a slow or low-memory Android phone: no intro film, no loader, the page shows at once and is marked lite", () => {
  for (const env of [{ connection: { effectiveType: "3g" }, deviceMemory: 8 }, { connection: { effectiveType: "4g" }, deviceMemory: 2 }]) {
    const b = browser(env);
    vm.runInNewContext(buildIntroBootScript(), b.sandbox);
    vm.runInNewContext(buildLoaderBootScript({ sessionKey: LOADER_SESSION_KEY, horse: "silhouette" }), b.sandbox);
    assert.equal(b.dataset.bsahIntro, undefined, "the intro film does not start");
    assert.equal(b.dataset.bsahLoaded, "1", "the loader does not cover the page");
    assert.equal(b.dataset.lite, "1");
    assert.equal(b.links.filter((l) => l.rel === "preload").length, 0, "the loader's picture is not fetched");
  }
});

test("a fast phone or computer keeps the full opening, unmarked", () => {
  const b = browser({ connection: { effectiveType: "4g" }, deviceMemory: 8 });
  vm.runInNewContext(buildIntroBootScript(), b.sandbox);
  vm.runInNewContext(buildLoaderBootScript({ sessionKey: LOADER_SESSION_KEY, horse: "silhouette" }), b.sandbox);
  assert.equal(b.dataset.bsahIntro, "1");
  assert.equal(b.dataset.lite, undefined);
});

test("Safari and Firefox (no connection or memory signal) keep the full opening", () => {
  const b = browser({});
  vm.runInNewContext(buildIntroBootScript(), b.sandbox);
  assert.equal(b.dataset.bsahIntro, "1");
  assert.equal(b.dataset.lite, undefined);
});
