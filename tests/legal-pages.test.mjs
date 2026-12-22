// Draft legal pages (Lane 5, 8 Dec 2026; /app-privacy 22 Dec 2026): /terms, /refunds, /safeguarding and /app-privacy exist, carry the visible draft banner, are linked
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

const status = await loadTs("lib/content/legal-status.ts");

test("drafts are not public: off by default, hidden routes, and never published while a marker remains", async () => {
  const text = legal.legalPages.flatMap((p) => p.sections.flatMap((s) => s.p)).join("\n");
  const markers = (text.match(/\[OWNER TO FILL:/g) ?? []).length;
  // The owner's rule (1 Dec 2026): visitors never see editorial or production notes. A marker is one.
  assert.ok(!(status.LEGAL_DRAFTS_PUBLISHED && markers > 0), `LEGAL_DRAFTS_PUBLISHED is true while ${markers} "[OWNER TO FILL" markers remain`);
  assert.deepEqual([...status.LEGAL_DRAFT_PATHS], legal.legalPages.map((p) => p.path));
  for (const page of legal.legalPages) {
    const src = await read(`app${page.path}/page.tsx`);
    assert.match(src, /if \(!LEGAL_DRAFTS_PUBLISHED\) notFound\(\);/, `${page.path} answers "not found" until the drafts are published`);
    assert.match(src, /LEGAL_DRAFTS_PUBLISHED \? \{\} : \{ robots: \{ index: false, follow: false \} \}/, `${page.path} is not indexed as a draft`);
  }
});

test("the footer small print and the sitemap list the pages once when published, and not at all before", async () => {
  const sitemap = await read("app/sitemap.ts");
  const expected = status.LEGAL_DRAFTS_PUBLISHED ? 1 : 0;
  for (const page of legal.legalPages) {
    assert.equal(site.legalNav.filter((l) => l.href === page.path).length, expected, `${page.path} in the footer ${expected} time(s)`);
    assert.ok(!sitemap.includes(`"${page.path}"`), `${page.path} is not hard-coded in the sitemap`);
  }
  assert.match(sitemap, /\.\.\.\(LEGAL_DRAFTS_PUBLISHED \? LEGAL_DRAFT_PATHS : \[\]\)/, "the sitemap follows the publication switch");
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

test("the delete-account page keeps to what the app does: a request the academy completes by hand", async () => {
  const src = await read("app/delete-account/page.tsx");
  assert.match(src, /completes it by hand/);
  assert.match(src, /are not deleted by this request/, "children's records stay, as the app says");
  assert.doesNotMatch(src, /deactivated immediately|permanently remove/, "no promise the app does not keep");
  assert.match(src, /data-legal-draft/, "the draft banner stays until counsel approves the text");
});
