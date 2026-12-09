// Owner, 1 Dec 2026: visitors never see editorial, review or production labels ("AI placeholder", "Flagged for clinical review",
// "Scientific review note", "(sample)" …). Sample data is flagged in code only. Two places keep a visible SAMPLE stamp because they
// show made-up records: the /verify demo passport record and the /app demo screens (excluded below), as do the admin preview
// and the gated board documents. Comments are stripped first, so a code comment may still say "placeholder".
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const SCAN = ["app", "components", "lib/content", "public/anatomy"];
const EXCLUDE = [
  /^app\/verify\//, /^components\/sections\/verify\//, /^lib\/verify\//,
  /^app\/app\//, /^components\/sections\/app\//, /^lib\/content\/app\.ts$/,
  /^app\/admin\//, /^app\/dev\//, /^components\/sections\/admin\//, /^app\/schools\/access\//,
  /^lib\/content\/(board-terms|mou)\.ts$/,
];
const BANNED = [
  /AI placeholder/i, /placeholder art/i, /flagged for (clinical )?review/i, /scientific (review|scope) note/i,
  /scientific accuracy audit/i, /supported evidence/i, /verified citation/i, /\(sample\)/i, /· sample\b/i,
  /sample (timings|figures|records|cadet)/i, /demo data/i, /illustrative (progression|views)/i, /placeholder image/i,
];

async function* walk(dir) {
  for (const e of await readdir(path.join(root, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) yield* walk(rel);
    else if (/\.(tsx?|html)$/.test(e.name)) yield rel;
  }
}

/** Drop comments so notes to editors may stay in the code: block, JSX, line and HTML comments. */
const stripComments = (src) =>
  src
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");

test("no editorial, review, AI or sample labels in public page copy", async () => {
  const hits = [];
  for (const dir of SCAN) {
    for await (const rel of walk(dir)) {
      if (EXCLUDE.some((r) => r.test(rel))) continue;
      const text = stripComments(await readFile(path.join(root, rel), "utf8"));
      for (const re of BANNED) {
        const m = text.match(re);
        if (m) hits.push(`${rel}: "${m[0]}"`);
      }
    }
  }
  assert.deepEqual(hits, [], `internal labels found on public pages:\n${hits.join("\n")}`);
});
