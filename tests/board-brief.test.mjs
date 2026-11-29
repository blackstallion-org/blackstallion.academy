// The School Board & Partnership Brief (founder's launch directive, 29 Nov 2026): the volume-linked slabs (25% up to 75 active cadets,
// 30% from 76), the commercial terms kept out of the public copy, the draft MOU and its PDF behind the same board session, and the
// "Request Board Access Code" lead gate. The locked/unlocked page itself is checked in a browser (scripts/e2e-smoke.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTs } from "./helpers/load-ts.mjs";

const schools = await loadTs("lib/content/schools.ts");
const pricing = await loadTs("lib/content/pricing.ts");

test("slabs: 25% up to 75 active cadets, 30% from 76, on ₹12,500 net base tuition", () => {
  assert.equal(schools.schoolSharePct(1), 25);
  assert.equal(schools.schoolSharePct(75), 25);
  assert.equal(schools.schoolSharePct(76), 30);
  assert.equal(schools.schoolSharePct(400), 30);
  assert.deepEqual(schools.boardBrief.slabs.map((s) => [s.school, s.bsah]), [[25, 75], [30, 70]]);
  assert.equal(pricing.price.core, 12500);
  assert.equal(pricing.price.kit, 5000);
});

test("public copy carries no revenue-share percentages", () => {
  for (const file of ["lib/content/home.ts", "lib/content/command.ts", "components/sections/schools/SchoolScenes.tsx", "components/sections/contact/Gates.tsx", "components/sections/home/Doors.tsx", "app/schools/page.tsx"]) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /2[57](\.5)?\s*(–|-|to)\s*30\s*%|\b(25|30)%/, file);
  }
  assert.doesNotMatch(schools.model.map((m) => m.title + m.line).join(" "), /%/);
});

test("the brief, the draft MOU and its PDF open only with a board session", () => {
  const access = readFileSync("app/schools/access/page.tsx", "utf8");
  assert.match(access, /readTrusteeSession/);
  assert.match(access, /<TrusteeProposal/);
  assert.match(readFileSync("app/schools/mou/page.tsx", "utf8"), /readTrusteeSession/);
  assert.match(readFileSync("app/schools/mou/actions.ts", "utf8"), /readTrusteeSession/);
  const trustee = readFileSync("lib/security/trustee.ts", "utf8");
  assert.match(trustee, /TRUSTEE_COOKIE_PATH = "\/schools"/);
  assert.match(trustee, /SESSION_SECONDS = 30 \* 24 \* 60 \* 60/);
});

test("Request Board Access Code is its own lead gate", () => {
  const actions = readFileSync("app/actions.ts", "utf8");
  assert.match(actions, /"board_access"/);
  assert.match(actions, /board_access: z\.object/);
  assert.match(readFileSync("lib/email/templates.ts", "utf8"), /board_access: "Board access code request"/);
});
