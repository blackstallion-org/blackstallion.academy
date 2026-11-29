// Contrast regressions found by the full-site WCAG audit before PR #31 merged (29 Nov 2026). Each was a colour that only worked on the
// retired dark scenes (owner, 4 Nov 2026: `.tone-dark` now resolves to the light palette) or that flips with the site theme on a
// surface that does not. The audit resolves every CSS colour, including Tailwind 4's oklab() fills; these tests pin the fixes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");

test("/tournaments fixture board sits on the house plate, not a black wash, and its status uses role tokens", async () => {
  const src = await read("components/sections/tournaments/TournamentScenes.tsx");
  const board = src.slice(src.indexOf("export function FixtureBoard"), src.indexOf("export function TournamentActionGallery"));
  assert.doesNotMatch(board, /bg-black\//, "bg-black/40 turned the light board grey (2.3:1 for the gold status)");
  assert.match(board, /<ol className="plate /);
  assert.doesNotMatch(board, /text-\[#/, "no hard-coded text hex");
});

test("the history covenant panel keeps a fixed light ground in both themes, with an AA kicker", async () => {
  assert.doesNotMatch(await read("components/history-scroll/CovenantBlock.tsx"), /var\(--color-ember\)/, "ember turns to dark leather in the dark theme");
  const css = await read("components/history-scroll/history-scroll.css");
  assert.match(css, /--hs-panel:/);
  assert.match(css, /\.hs-covenant-kicker \{ color: color-mix\(in srgb, var\(--hs-gold\) 50%, var\(--hs-ink\)\); \}/);
});

test("small labels use role tokens that pass on the light ground", async () => {
  assert.doesNotMatch(await read("components/sections/stride/MovementLab.tsx"), /text-caramel/, "caramel is the dark-theme brass: 2.85:1 on ivory");
  assert.doesNotMatch(await read("components/film/CinematicStoryReel.tsx"), /text-sand\/60/, "sand at 60% is 3.2:1 on ivory");
});
