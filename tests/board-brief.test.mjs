// The School Board & Partnership Brief (founder's launch directive, 29 Nov 2026): the volume-linked slabs (25% up to 75 active cadets,
// 30% from 76), the commercial terms kept out of everything public, the draft MOU and its PDF behind the same board session, and the
// "Request Board Access Code" lead gate.
//
// The terms live in lib/content/board-terms.ts, which only server files may import: anything a "use client" file imports (directly
// or through another module) is shipped to every visitor as JavaScript. 29 Nov 2026 review: the first version kept the slabs in
// lib/content/schools.ts and the MOU clauses in lib/content/mou.ts, both imported by client components, and the slab table ended up in
// the public chunks of /schools, /contact, /parents, /fleet and the locked pages. The built bundles are scanned in scripts/e2e-smoke.mjs;
// this file checks the source rules, and the locked/unlocked pages are checked in a browser there too.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { loadTs } from "./helpers/load-ts.mjs";

const terms = await loadTs("lib/content/board-terms.ts");
const pricing = await loadTs("lib/content/pricing.ts");

/** Phrases that only the brief may show (also used by the e2e bundle scan). */
const TERMS = [/Slab I\b/, /Slab II/, /net monthly tuition pool/i, /4-tier insurance/i, /from 76 active cadets/i, /OpEx & fleet/];

function sourceFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (["node_modules", ".next", "output", "video", "public"].includes(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) sourceFiles(path, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(path);
  }
  return out;
}
const files = ["app", "components", "lib"].flatMap((d) => sourceFiles(d));

test("slabs: 25% up to 75 active cadets, 30% from 76, on ₹12,500 net base tuition", () => {
  assert.equal(terms.schoolSharePct(1), 25);
  assert.equal(terms.schoolSharePct(75), 25);
  assert.equal(terms.schoolSharePct(76), 30);
  assert.equal(terms.schoolSharePct(400), 30);
  assert.deepEqual(terms.boardBrief.slabs.map((s) => [s.school, s.bsah]), [[25, 75], [30, 70]]);
  assert.equal(terms.boardBrief.slabTwoFrom, 76);
  assert.equal(pricing.price.core, 12500);
  assert.equal(pricing.price.kit, 5000);
});

test("no client file imports the terms (a type-only import is erased and allowed)", () => {
  for (const file of files) {
    const src = readFileSync(file, "utf8");
    if (!/^\s*["']use client["']/m.test(src)) continue;
    assert.doesNotMatch(src, /^import\s+(?!type\b)[^;]*["']@\/lib\/content\/board-terms["']/m, `${file} is a client file importing board-terms`);
  }
});

test("the terms are written only in board-terms.ts", () => {
  for (const file of files) {
    if (file.endsWith(join("lib", "content", "board-terms.ts"))) continue;
    const src = readFileSync(file, "utf8");
    for (const t of TERMS) assert.doesNotMatch(src, t, `${file} contains ${t}`);
  }
});

test("public copy carries no revenue-share percentages", () => {
  // site.ts feeds the Chapters drawer and the footer on every page (29 Nov 2026 review: its chapter 17 blurb read "the 25% / 30% model").
  for (const file of ["lib/content/home.ts", "lib/content/command.ts", "lib/content/schools.ts", "lib/content/mou.ts", "lib/content/site.ts", "components/sections/schools/SchoolScenes.tsx", "components/sections/contact/Gates.tsx", "components/sections/home/Doors.tsx", "app/schools/page.tsx", "app/sovereign-ledger/page.tsx"]) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /2[57](\.5)?\s*(–|-|to)\s*30\s*%|\b(25|30)%/, file);
  }
});

test("no public source pairs a percentage with the revenue share (CSS positions like \"30%\" are allowed)", () => {
  const SHARE = /\b(25|30)\s*%\s*(\/|or|and|–|-)\s*(25|30)\s*%|\b(25|30)\s*%\s+(model|share|slab|of (the )?(net )?tuition|revenue)/i;
  for (const dir of ["lib/content", "components", "app"]) {
    for (const file of sourceFiles(dir)) {
      if (/board-terms\.ts$|app\/schools\/access\/|app\/schools\/mou\//.test(file)) continue; // the gated brief itself
      assert.doesNotMatch(readFileSync(file, "utf8"), SHARE, file);
    }
  }
});

// 30 Nov 2026 (third review): the PDF keeps the tuition-sharing pitch itself off the public scroll, not only the figures. Three lines
// slipped past the percentage guards: /contact ("the school shares in the tuition"), the Command Terminal ("a two-tier, volume-linked
// share … of net collected base tuition") and the home teaser copy.
const TUITION_PITCH = /shares? (in )?the tuition|volume-linked share|share of (the )?(net )?(collected )?(base )?tuition/i;
test("no public source pitches the tuition share (it lives only in the gated brief)", () => {
  for (const dir of ["lib/content", "components", "app"]) {
    for (const file of sourceFiles(dir)) {
      if (/board-terms\.ts$|app\/schools\/access\/|app\/schools\/mou\//.test(file)) continue;
      assert.doesNotMatch(readFileSync(file, "utf8"), TUITION_PITCH, file);
    }
  }
  // and the guard itself catches the three lines it was written for
  for (const old of ["the school shares in the tuition under a signed agreement", "It is a two-tier, volume-linked share.", "and shares the tuition with the school"]) assert.match(old, TUITION_PITCH);
});

test("the brief, the draft MOU and its PDF open only with a board session", () => {
  const access = readFileSync("app/schools/access/page.tsx", "utf8");
  assert.match(access, /readTrusteeSession/);
  assert.match(access, /<TrusteeProposal/);
  const mou = readFileSync("app/schools/mou/page.tsx", "utf8");
  assert.match(mou, /readTrusteeSession/);
  assert.match(mou, /<MouGenerator terms=\{mouTerms\}/);
  assert.match(readFileSync("app/schools/mou/actions.ts", "utf8"), /readTrusteeSession/);
  const trustee = readFileSync("lib/security/trustee.ts", "utf8");
  assert.match(trustee, /TRUSTEE_COOKIE_PATH = "\/schools"/);
  assert.match(trustee, /SESSION_SECONDS = 30 \* 24 \* 60 \* 60/);
});

test("the shared code cannot name the school, so the MoU request asks for it", () => {
  const proposal = readFileSync("app/schools/access/proposal.tsx", "utf8");
  assert.match(proposal, /name: "organisation", label: "School and city", required: true/);
  assert.doesNotMatch(proposal, /hidden=\{\{ organisation/);
});

test("Request Board Access Code is its own lead gate", () => {
  const actions = readFileSync("app/actions.ts", "utf8");
  assert.match(actions, /"board_access"/);
  assert.match(actions, /board_access: z\.object/);
  assert.match(readFileSync("lib/email/templates.ts", "utf8"), /board_access: "Board access code request"/);
});
