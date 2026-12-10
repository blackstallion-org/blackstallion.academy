// Accessibility defects found by a rendered axe-core sweep of every sitemap route at 390 and 1440 px on a production
// build (10 Dec 2026; report docs/qa/RENDERED_SWEEP_2026-12-10.md). Source-level checks, as elsewhere in this folder,
// so each fix cannot quietly come back.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("TextAnimate: the words are read from a screen-reader copy, not an aria-label on a role-less <p>/<span>", () => {
  const s = src("components/motion/TextAnimate.tsx");
  assert.doesNotMatch(s, /aria-label=\{children\}/, "aria-label is prohibited on p/span without a role and many screen readers drop it");
  assert.match(s, /<span className="sr-only">\{children\}<\/span>/, "one sr-only copy of the full string");
  assert.match(s, /aria-hidden/, "the animated pieces stay hidden from assistive technology");
});

test("brand lockup: the two lines are separated by a real space, so the home link's text is inside its label", () => {
  const s = src("components/brand/Wordmark.tsx");
  assert.match(s, /Black Stallion<\/span>\s*\{\/\*[^]*?\*\/\}\s*\{" "\}/, "a space between 'Black Stallion' and 'Academy of Horsemanship'");
  for (const f of ["components/site/SiteNav.tsx", "app/admin/EntryHeader.tsx"]) {
    const labels = [...src(f).matchAll(/<Link href="\/"[^>]*aria-label="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(labels.length > 0, `${f}: the home link has a label`);
    for (const l of labels) assert.ok(l.includes("Black Stallion Academy of Horsemanship"), `${f}: "${l}" contains the visible name`);
  }
});

test("sound toggle and the plate's step buttons: the accessible name contains the visible words, in order", () => {
  assert.match(src("components/site/SoundToggle.tsx"), /aria-label=\{`Sound \$\{label\.toLowerCase\(\)\}, choose what plays`\}/);
  const plate = src("components/sections/anatomy/SpecimenPlate.tsx");
  assert.match(plate, /aria-label="Prev point"/);
  assert.match(plate, /aria-label="Next point"/);
  const sound = src("components/site/SoundToggle.tsx");
  assert.match(sound, />Sound<\/span>\s*\{\/\*[^]*?\*\/\}\s*\{" "\}/, "a space between 'Sound' and the state word, or the text reads 'SoundOff'");
  const gallop = src("components/sections/legend/GallopPanel.tsx");
  assert.match(gallop, /Play the film · \{film\.seconds\} s<\/span>/, "the visible words");
  assert.match(gallop, /aria-label=\{`Play the film · \$\{film\.seconds\} s: \$\{film\.title\}`\}/, "the name starts with them");
});

test("stride lab: role=img wraps the footfall bars only, never the scrubber slider; the table scroller takes focus", () => {
  const s = src("components/sections/stride/MovementLab.tsx");
  const img = s.indexOf('role="img" aria-label="Typical walk footfall bars');
  const slider = s.indexOf('data-lab="slider"');
  assert.ok(img > 0 && slider > img, "both exist, bars first");
  // the role=img element closes before the slider starts: count the divs opened and closed between them
  const between = s.slice(s.lastIndexOf("<div", img), slider);
  const opened = (between.match(/<div\b/g) || []).length;
  const closed = (between.match(/<\/div>/g) || []).length;
  assert.equal(closed, opened, "the role=img div is closed before the slider (no interactive element inside an image)");
  assert.match(s, /overflow-x-auto[^"]*" tabIndex=\{0\} role="region" aria-label=\{LAB_TABLE\.caption\}/);
});

test("small text meets 4.5:1 where axe measured less: footer numbers, /command chapter label, /director seat line", () => {
  assert.doesNotMatch(src("components/site/Footer.tsx"), /text-\[0\.72em\] text-gold\/80/, "4.18:1 at 80 % opacity");
  assert.match(src("components/sections/command/CommandHero.tsx"), /<p className="label text-gold">Chapter/, "brass on the peach panel was 3.9:1");
  assert.match(src("app/director/page.tsx"), /text-sand">\{director\.charter\.seat\}/, "dust on the director's panel was 4.48:1");
});
