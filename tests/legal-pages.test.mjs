// Draft legal pages (Lane 5, 8 Dec 2026): /terms, /refunds and /safeguarding exist, carry the visible draft banner, are linked
// from the footer small print and listed in the sitemap, and never invent a fact the site does not already state.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const legal = await loadTs("lib/content/legal.ts");
const site = await loadTs("lib/content/site.ts");
const read = (p) => readFile(path.join(root, p), "utf8");

test("each draft legal page has a route that renders the shared draft layout", async () => {
  for (const page of legal.legalPages) {
    const src = await read(`app${page.path}/page.tsx`);
    assert.match(src, /LegalDraftPage/, `${page.path} must use LegalDraftPage (it carries the draft banner)`);
    assert.match(src, /canonical: page\.path/, `${page.path} sets its canonical address`);
  }
  const layout = await read("components/site/LegalDraftPage.tsx");
  assert.match(layout, /LEGAL_DRAFT_NOTICE/);
  assert.equal(legal.LEGAL_DRAFT_NOTICE, "Draft, waiting for legal review.");
});

test("the footer small print and the sitemap list all three pages once", async () => {
  const sitemap = await read("app/sitemap.ts");
  for (const page of legal.legalPages) {
    assert.equal(site.legalNav.filter((l) => l.href === page.path).length, 1, `${page.path} in the footer once`);
    assert.ok(sitemap.includes(`"${page.path}"`), `${page.path} in the sitemap`);
  }
});

test("missing facts are left for the owner, not invented", () => {
  const text = legal.legalPages.flatMap((p) => p.sections.flatMap((s) => s.p)).join("\n");
  // Things the site has never stated: they must appear only inside an [OWNER TO FILL: …] marker.
  const outside = text.replace(/\[OWNER TO FILL: [^\]]+\]/g, "");
  for (const invented of [/\bCIN\b/, /GSTIN/, /\b\d+ (working )?days? (of|after) (payment|request)/i, /refund(ed)? within/i, /\bPOCSO\b/]) {
    assert.doesNotMatch(outside, invented, `stated without a source: ${invented}`);
  }
  assert.ok((text.match(/\[OWNER TO FILL:/g) ?? []).length >= 10, "open facts are marked for the owner");
  // Facts that are on the site already are stated plainly.
  assert.match(text, /₹12,500 \+ GST/);
  assert.match(text, /by the 5th of each month/);
  assert.match(text, /30 days' written notice/);
  assert.match(text, /no payment is taken on this website/i);
});
