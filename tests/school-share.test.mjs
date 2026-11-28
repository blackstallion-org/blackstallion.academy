// The partner-school revenue share (owner's blueprint, 28 Nov 2026): 25% of the Net Monthly Tuition Pool up to 75 active
// cadets, 30% for 76+, on ₹12,500 base tuition a month (GST and the ₹5,000 Welcome Kit excluded).
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTs } from "./helpers/load-ts.mjs";

const schools = await loadTs("lib/content/schools.ts");
const pricing = await loadTs("lib/content/pricing.ts");

test("base tuition is ₹12,500 a month and the Welcome Kit ₹5,000", () => {
  assert.equal(pricing.price.core, 12500);
  assert.equal(pricing.price.kit, 5000);
  assert.equal(pricing.total.monthly, 14750);
  assert.equal(pricing.total.firstMonth, 20650);
});

test("75 active cadets earn 25% of the pool", () => {
  const r = schools.schoolShare(75);
  assert.equal(r.pct, 25);
  assert.equal(r.monthlyPool, 937500);
  assert.equal(r.schoolMonth, 234375);
  assert.equal(r.schoolYear, 234375 * 12);
});

test("76 active cadets earn 30% of the whole pool", () => {
  const r = schools.schoolShare(76);
  assert.equal(r.pct, 30);
  assert.equal(r.monthlyPool, 950000);
  assert.equal(r.schoolMonth, 285000);
  assert.equal(r.schoolFiveYear, 285000 * 60);
});

test("the pool excludes GST and the kit", () => {
  assert.equal(schools.schoolShare(1).monthlyPool, pricing.price.core);
});
