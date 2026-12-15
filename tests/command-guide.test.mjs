// The Command's guide, the cowboy and his horse (13 Dec 2026). A visitor wrote "it will be awesome if the image is completely
// visible": the box was 16:9 with a max-height cap and the film was cropped to fill it, so a short laptop window cut off the heads
// and phones (a square box) cut off the tail and the barrel. These checks keep the film whole: the box is always exactly 16:9 and
// shrinks through its width, and the film is fitted, never cropped. The browser check that measured it at 390, 1366×650 and 1440
// is in PROGRESS.md (13 Dec 2026). Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const read = (rel) => readFileSync(path.join(root, rel), "utf8");
const css = read("components/sections/command/CommandExperience.module.css");

test("the guide's box is always 16:9 and narrows instead of cropping (home teaser and /contact)", () => {
  const hero = css.match(/\.teaserHero\{[^}]*\}/)?.[0] ?? "";
  assert.match(hero, /aspect-ratio:16\/9/);
  assert.match(hero, /width:min\(100%,calc\(86svh \* 16 \/ 9\)/);
  assert.doesNotMatch(hero, /max-height/);
  assert.doesNotMatch(css, /\.teaserHero\{aspect-ratio:1\/1\}/, "no square box on phones");
  assert.doesNotMatch(css, /\.teaserHero::after/, "no dark fade over the boots");
  const guide = css.match(/\.guide \{[^}]*\}/)?.[0] ?? "";
  assert.match(guide, /aspect-ratio: 16 \/ 9/);
  assert.match(guide, /width: min\(100%, calc\(62svh \* 16 \/ 9\)\)/);
  assert.doesNotMatch(guide, /max-height/);
});

test("every placement fits the film whole (contain), never cropped", () => {
  for (const file of ["components/sections/command/CommandExperience.tsx", "components/sections/command/CommandHero.tsx"]) {
    const src = read(file);
    const uses = src.match(/<CursorScrubVideo[^>]*\/>/g) ?? [];
    assert.ok(uses.length > 0, file);
    for (const use of uses) assert.match(use, /fit="contain"/, `${file}: ${use}`);
  }
});

test("phones get the 640 px copy of the film, every frame a keyframe, much smaller than the full one", () => {
  const src = read("components/sections/command/CursorScrubVideo.tsx");
  assert.match(src, /asset\("\/video\/command-scrub-sm\.mp4"\)/);
  assert.match(src, /\(max-width: 767px\)/);
  const small = path.join(root, "public/video/command-scrub-sm.mp4");
  assert.ok(existsSync(small));
  assert.ok(statSync(small).size < 1.6 * 1024 * 1024, "the phone copy stays under 1.6 MB");
  assert.ok(statSync(small).size < statSync(path.join(root, "public/video/command-scrub.mp4")).size / 3);
});
