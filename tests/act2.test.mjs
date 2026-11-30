// Act II completion directive (29 Nov 2026): Chapter 11 · The Guardian (/parents), Chapter 12 · The Hall of Valour (/cadets) and the
// STPCI council link. Every copy line the directive gives verbatim is checked here, along with what it asked to remove.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFile(path.join(root, p), "utf8");
const academy = await loadTs("lib/content/academy.ts");
const parents = await loadTs("lib/content/parents.ts");
const peg = await loadTs("lib/content/peg.ts");
const fx = await loadTs("lib/content/fx-scenes.ts");
const site = await loadTs("lib/content/site.ts");
const chapters = await loadTs("lib/content/chapters.ts");
const council = await loadTs("lib/content/council.ts");

test("/parents hero: the anchor line sits under the lead, verbatim", async () => {
  assert.equal(parents.parentsHero.anchor, "A parent should never have to guess what happens after the school bell rings—every session, safety check, and milestone belongs in clear view.");
  const scenes = await read("components/sections/parents/ParentScenes.tsx");
  assert.ok(scenes.indexOf("parentsHero.lead") < scenes.indexOf("parentsHero.anchor"), "anchor comes after the lead");
});

test("/parents five windows: in order, scroll-tied, window 04 shows the passport render with the new caption", async () => {
  const w = parents.guardianWindows.windows;
  assert.deepEqual(w.map((x) => `${x.n} ${x.title}`), ["01 Arena Rail", "02 Same-Day Notes", "03 Ten-Second Archive", "04 Sealed Passport", "05 Helmet First"]);
  assert.equal(w[3].image, "passportCover");
  assert.match(w[3].caption, /verified by ex-cavalry instructors and academy standards\.$/);
  assert.doesNotMatch(JSON.stringify(w), /former(ly)? cavalry masters/);
  assert.equal(parents.guardianWindows.portal.href, "/app");
  const comp = await read("components/sections/parents/GuardianWindows.tsx");
  assert.match(comp, /PinnedScene/);
  assert.match(comp, /reducedFallback/);
  assert.doesNotMatch(comp, /gsap|setInterval|setTimeout/, "no timers: the scroll position alone drives the windows");
  const page = await read("app/parents/page.tsx");
  assert.match(page, /<GuardianWindows \/>/);
  assert.doesNotMatch(page, /ParentVantageGallery/);
});

test("/parents morning cards: no SAMPLE, minutes into the session, the new caption", async () => {
  assert.deepEqual(peg.academyDay.map((c) => `${c.time} ${c.title}`), ["00:14 Tack up first.", "00:28 Walk them in.", "00:42 Hear the plan.", "00:58 Thank the horse."]);
  assert.equal(fx.morningCurtain.note, "Morning and late-afternoon batches scheduled by campus and age group.");
  const curtain = await read("components/sections/parents/MorningCurtain.tsx");
  assert.doesNotMatch(curtain, /timeNote|SAMPLE|"Sample"/);
});

test("/parents fees: the receipt keeps its figures and adds the partnership-discount line", async () => {
  assert.equal(academy.feesNote, "School-hosted group discounts apply only under formal school partnership agreements.");
  assert.match(await read("components/sections/parents/ParentScenes.tsx"), /\{feesNote\}/);
});

test("/parents standing orders: Q08 without the sample tag, Q09 and Q10 verbatim, ten in all", () => {
  assert.equal(academy.faq.length, 10);
  assert.equal(academy.faq[7].q, "Can we pause?");
  assert.equal(academy.faq[7].a, "Yes, with 30 days' written notice prior to the next billing cycle, subject to enrolment terms.");
  assert.equal(academy.faq[8].q, "What does my child wear to the first session?");
  assert.equal(academy.faq[8].a, "Comfortable full-length trousers (no shorts or loose flowing fabrics), sturdy closed-toe footwear, and a water bottle; certified helmets, riding boots, gloves, and schooling gear are provided or issued through the Cadet Welcome Kit as your child progresses.");
  assert.equal(academy.faq[9].q, "How are batches grouped by age and skill?");
  assert.equal(academy.faq[9].a, "Cadets (ages 6–17) are grouped into small, age- and experience-appropriate batches so beginners build calm balance and safety first while experienced riders progress at their own pace.");
  assert.doesNotMatch(JSON.stringify(academy.faq), /sample/i);
});

test("/parents application: three steps with the directive's fields, one application path", async () => {
  const portal = await read("components/sections/parents/CadetAdmissionPortal.tsx");
  for (const f of ['"zone"', '"school"', '"experience"', '"batch"']) assert.ok(portal.includes(`name: ${f}`), `field ${f}`);
  assert.match(portal, /fields: \["zone", "school", "experience"\]/);
  assert.match(portal, /fields: \["batch", "message"\]/);
  assert.match(portal, /anyOf: \{ fields: \["email", "phone"\]/, "email-or-phone is checked before Continue");
  assert.match(portal, /aria-expanded/);
  const actions = await read("app/actions.ts");
  for (const f of ["school", "experience", "batch"]) assert.match(actions, new RegExp(`${f}: opt\\(\\)`));
  const page = await read("app/parents/page.tsx");
  assert.doesNotMatch(page, /enrol-h|inscription="Enrol"/, "the separate Enrol banner is gone");
});

test("/cadets: a six-stage day with no clock times", () => {
  assert.deepEqual(academy.day.map((d) => `${d.n} ${d.stage} • ${d.title}`), [
    "01 Dawn brief • Stoic Daily Spark",
    "02 School hours • Posture Travels With Them",
    "03 Arena arrival • The Gate & Ground Care",
    "04 Saddle work • Mounted Session",
    "05 Debrief • Log & Ten-Second Milestone",
    "06 Night watch • Lights Out",
  ]);
  assert.doesNotMatch(JSON.stringify(academy.day), /\b\d{1,2}:\d{2}\b|\b(AM|PM)\b/);
  assert.equal(academy.day[0].text, "A 30-second morning audio brief on focus and self-command in the Sovereign App.");
});

test("/cadets: the closing line, the clean reels, the new uniform photo", async () => {
  assert.equal(academy.cadetsClosing, "True valour in the arena is not recklessness—it is steady hands, a clear head, and respect for the horse when every eye is watching.");
  const page = await read("app/cadets/page.tsx");
  assert.ok(page.indexOf("<ValourLine />") > 0 && page.indexOf("<ValourLine />") < page.indexOf("<ReplayHeadline"), "closing line sits above the closing headline");
  const scenes = await read("components/sections/cadets/CadetScenes.tsx");
  assert.doesNotMatch(scenes, /M50 30 L50 62/, "no drawn skeleton over the reels");
  assert.ok(academy.reels.every((r) => !("track" in r)));
  const spec = scenes.slice(scenes.indexOf("export function UniformSpec"));
  assert.match(spec, /navy-standing\.webp/);
  assert.doesNotMatch(spec, /ceremonial-reference\.webp/);
});

test("/cadets passport: the print layout, no sample record", async () => {
  const book = await read("components/sections/cadets/PassportBook.tsx");
  assert.doesNotMatch(book, /Sample record|Cadet Alpha|Financial District|BSAH-2026-HYD/, "a blank page carries no sample code");
  assert.match(book, /passportPrint/);
  const p = academy.passportPrint;
  const text = JSON.stringify(p);
  for (const s of ["Paste cadet photo here", "Cadet ID no.", "BSAH-2026-", "Assigned stallion", "Valid until", "Authorized signatory", "Rank seals", "Logged arena hours", "Instructor sign-off stamp", "Cadet verification QR", "Dominus sui, dominus equi", "Master of Oneself, Master of the Horse"]) {
    assert.ok(text.includes(s), `passport shows "${s}"`);
  }
  assert.deepEqual(p.record.ranks, ["Squire", "Outrider", "Cavalier", "Sovereign"]);
  assert.doesNotMatch(text, /Rider\b|Knight|Lancer/, "the print sheet's older rank names stay off the site");
});

test("/cadets text follows the theme: no fixed ink colour on the cards or the uniform collection", async () => {
  const reel = await read("components/sections/shared/StaticImageReel.tsx");
  const editorial = reel.slice(reel.indexOf('variant === "editorial"'), reel.indexOf('className="tone-dark bg-night'));
  assert.doesNotMatch(editorial, /text-ink|border-ink/);
  assert.doesNotMatch(await read("components/sections/cadets/UniformCollection.tsx"), /text-ink/);
  assert.doesNotMatch(await read("components/sections/cadets/CadetScenes.tsx"), /text-ivory/);
});

test("STPCI: the council page is a sub-page of Chapter 16, and its crest links to it", async () => {
  assert.deepEqual(site.subpages.find((s) => s.href === "/stpci"), { href: "/stpci", title: "The Council · STPCI", chapter: "/tournaments" });
  assert.equal(site.chapterOf("/stpci").n, 16);
  assert.equal(site.reels.length, 18, "still eighteen chapters");
  assert.match(await read("app/sitemap.ts"), /"\/stpci"/);
  const footer = await read("components/site/Footer.tsx");
  assert.match(footer, /<Link href="\/stpci"[\s\S]*?stpci-medal\.webp[\s\S]*?The council[\s\S]*?<\/Link>/, "seal and label are one link");
  assert.equal(chapters.hallPathway.badge.href, "/stpci");
  assert.equal(chapters.hallPathway.items.find((i) => i.title.startsWith("STPCI")).href, "/stpci");
  const page = await read("app/stpci/page.tsx");
  assert.match(page, /mode="turn"/, "the emblem rotates");
  assert.equal(council.council.pathway.stages.length, 3);
  assert.doesNotMatch(JSON.stringify(council.council), /officially recogni[sz]ed|affiliated/i, "no new recognition claims");
});

test("the printed passport address resolves: /passport → /sovereign", async () => {
  assert.match(await read("next.config.mjs"), /source: "\/passport", destination: "\/sovereign"/);
});

test("the Monument's \"Open the seven-point study\" link lands on /anatomy#study", async () => {
  const cta = chapters.statueStudy?.cta ?? Object.values(chapters).find((v) => v && typeof v === "object" && v.cta?.href === "/anatomy#study")?.cta;
  assert.equal(cta?.href, "/anatomy#study");
  assert.match(await read("app/anatomy/page.tsx"), /id="study"/);
});

test("the shared curtain settles a reversed transition at its start before retiring it (review, 29 Nov 2026)", async () => {
  const src = await read("components/motion/fx/CurtainChapters.tsx");
  assert.match(src, /if \(old\.reversed\(\)\) old\.progress\(0\);\s*else old\.progress\(1\);\s*old\.kill\(\);/);
  assert.doesNotMatch(src, /tl\.current\?\.progress\(1\)/, "progress(1) on a reversed timeline restarts it backwards");
});

test("the five windows never show two captions at once and never thin the picture", async () => {
  const src = await read("components/sections/parents/GuardianWindows.tsx");
  assert.match(src, /function useCaptionOpacity/);
  assert.match(src, /function usePictureOpacity/);
  assert.doesNotMatch(src, /useWindowOpacity/);
});
