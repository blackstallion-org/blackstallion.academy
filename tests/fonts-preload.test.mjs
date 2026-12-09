// Font loading (9 Dec 2026, phone speed item 3). next/font preloads every file of a font that has `preload: true`, so a font file
// that is only needed on one or two pages must live in its own `localFont` with `preload: false`. What this proves (source level):
// the Plus Jakarta Sans italic is not in the preloaded `jakarta` font, it has its own non-preloaded font and variable, the italic
// helper class exists, and the only components that set sans-serif italic text use it. What it does NOT prove: the bytes saved or
// that no page paints italic UI text in the fallback (check the network panel on /pratap-story and /schools campus specs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const read = (f) => readFile(path.join(root, f), "utf8");
const fonts = await read("lib/fonts.ts");

/** The source of one `export const <name> = localFont({ ... });` call. */
const call = (name) => {
  const m = fonts.match(new RegExp(`export const ${name} = localFont\\(\\{([\\s\\S]*?)\\n\\}\\);`));
  assert.ok(m, `${name} is declared with localFont`);
  return m[1];
};

test("the preloaded Jakarta font carries the upright file only", () => {
  const jakarta = call("jakarta");
  assert.match(jakarta, /plus-jakarta-sans-latin-wght-normal\.woff2/);
  assert.doesNotMatch(jakarta, /italic/);
  assert.doesNotMatch(jakarta, /preload:\s*false/, "the upright UI face is needed on first paint everywhere");
});

test("the Jakarta italic has its own font, not preloaded, with its own variable", () => {
  const italic = call("jakartaItalic");
  assert.match(italic, /plus-jakarta-sans-latin-wght-italic\.woff2/);
  assert.match(italic, /style:\s*"italic"/);
  assert.match(italic, /preload:\s*false/);
  assert.match(italic, /variable:\s*"--font-jakarta-italic"/);
  assert.match(fonts, /fontVariables = \[[^\]]*jakartaItalic/, "its variable reaches <html>");
});

test("the faces used on every first paint are still preloaded", () => {
  for (const name of ["serifDisplay", "jakarta", "newsreader"]) assert.doesNotMatch(call(name), /preload:\s*false/, name);
  for (const name of ["kalnia", "mona", "martian", "rupee", "jakartaItalic"]) assert.match(call(name), /preload:\s*false/, name);
});

test(".t-ui-italic uses the italic family, then the normal sans stack", async () => {
  const css = await read("app/globals.css");
  const rule = css.match(/\.t-ui-italic\s*\{([^}]*)\}/);
  assert.ok(rule, ".t-ui-italic is defined");
  assert.match(rule[1], /var\(--font-jakarta-italic\)/);
  assert.match(rule[1], /var\(--font-sans\)/);
  assert.match(rule[1], /font-style:\s*italic/);
});

test("sans-serif (t-ui / label) italic text uses .t-ui-italic, and no other component adds it", async () => {
  assert.match(await read("components/sections/pratap-story/PratapAfterword.tsx"), /t-ui-italic/);
  assert.match(await read("components/sections/schools/campus/FacilityInformationPanel.tsx"), /t-ui-italic/);
  // A bare `italic` next to `t-ui` or `font-sans` would pull Jakarta italic from the (now upright-only) main family.
  const { readdir } = await import("node:fs/promises");
  const hits = [];
  async function* walk(dir) {
    for (const e of await readdir(path.join(root, dir), { withFileTypes: true })) {
      const rel = `${dir}/${e.name}`;
      if (e.isDirectory()) yield* walk(rel);
      else if (/\.tsx$/.test(e.name)) yield rel;
    }
  }
  for (const dir of ["app", "components"]) {
    for await (const rel of walk(dir)) {
      for (const [i, line] of (await read(rel)).split("\n").entries()) {
        const bare = line.replace(/t-ui-italic|not-italic/g, "");
        if (/(^|[^-\w])italic\b/.test(bare) && /(^|[^-\w])(t-ui|font-sans)\b/.test(bare)) hits.push(`${rel}:${i + 1}`);
      }
    }
  }
  assert.deepEqual(hits, [], "sans italic must go through .t-ui-italic");
});
