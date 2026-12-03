import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTs } from "./helpers/load-ts.mjs";

// Specimen Plate 02 (home "stallion" section and /anatomy): seven points, each with a pin, a pill and a card. On 2 Dec 2026 the owner
// saw a pill at 3/7 over a card at 4/7, and the second point ("neck") had a pin and a pill but no card, because its card was keyed
// "poll". The numbers now come from one list (platePoints); these tests keep the list and the cards in step.

const SEVEN = ["ears", "neck", "chest", "saddle", "flank", "hindquarters", "hoof"];

test("every hotspot has a card, and the plate shows all seven in head-to-tail order", async () => {
  const { hotspots, instrumentNodes, platePoints } = await loadTs("lib/content/anatomy.ts");
  assert.deepEqual(hotspots.map((h) => h.id), SEVEN);
  const cards = new Set(instrumentNodes.map((n) => n.id));
  assert.deepEqual(hotspots.filter((h) => !cards.has(h.id)).map((h) => h.id), [], "a hotspot has a pin but no card");
  assert.deepEqual(instrumentNodes.filter((n) => !SEVEN.includes(n.id)).map((n) => n.id), [], "a card has no pin");
  assert.deepEqual(platePoints().map((p) => p.id), SEVEN);
});

test("pill number, card number and total agree for every point", async () => {
  const { platePoints } = await loadTs("lib/content/anatomy.ts");
  const points = platePoints();
  points.forEach((p, i) => {
    assert.equal(p.n, i + 1, `${p.id}: number`);
    assert.equal(p.total, 7, `${p.id}: total`);
    assert.ok(p.node && p.node.name && p.node.title, `${p.id}: the card has a name and a title`);
  });
});

test("a subset keeps its own consecutive numbers (the home plate passes its own list)", async () => {
  const { platePoints, hotspots } = await loadTs("lib/content/anatomy.ts");
  const some = platePoints(["ears", "saddle", "hoof"]);
  assert.deepEqual(some.map((p) => [p.id, p.n, p.total]), [["ears", 1, 3], ["saddle", 2, 3], ["hoof", 3, 3]]);
  const { instrument } = await loadTs("lib/content/home.ts");
  const ids = new Set(hotspots.map((h) => h.id));
  assert.deepEqual(instrument.points.filter((id) => !ids.has(id)), [], "the home plate names a point that does not exist");
  assert.equal(platePoints(instrument.points).length, instrument.points.length, "the home plate loses a point");
});
