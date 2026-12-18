// The chairman's Master Website Update Document (Dec 2026) and his SEO and social message, with the owner's decisions of
// 18 Dec 2026: unsourced figures softened, the scripts kept internal, the Chapter Compass inside the home's closing section with
// real chapter numbers, a /card link for the NFC cards, the official number on the site and in the schema, and no public
// revenue-share wording.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFileSync(path.join(root, p), "utf8");
const site = await loadTs("lib/content/site.ts");
const { director } = await loadTs("lib/content/director.ts");
const { council } = await loadTs("lib/content/council.ts");
const { compass } = await loadTs("lib/content/home.ts");
const { custodians } = await loadTs("lib/content/custodians.ts");
const status = await loadTs("lib/content/custodians-status.ts");

test("Mir Raza Ali Khan's director profile is on /director, verbatim and without a photograph", () => {
  const raza = director.directors.find((d) => d.name === "Mir Raza Ali Khan");
  assert.ok(raza, "profile present");
  assert.equal(raza.title, "Director — Operations & Athletics");
  assert.match(raza.paragraphs[0], /^Mir Raza Ali Khan is a disciplined multi-sport athlete and coach/);
  assert.ok(!("image" in raza) && !("photo" in raza), "no photograph field");
  const page = read("app/director/page.tsx");
  const block = page.slice(page.indexOf('aria-labelledby="directors-h"'), page.indexOf("Vision: the founder's letter"));
  assert.ok(block.length > 100, "the directors section renders");
  assert.doesNotMatch(block, /<Image|<FilmImage|<img/, "no director photograph");
  // The PRD's internal profit split never reaches a public page.
  assert.doesNotMatch(JSON.stringify(director), /profit split|operating profit/i);
});

test("Custodians of the Line stays unpublished until the owner answers the fact-check; then it is a sub-page of chapter 01", () => {
  const route = "/heritage/marwari-revival";
  assert.equal(status.CUSTODIANS_ROUTE, route);
  assert.equal(custodians.route, route);
  assert.ok(existsSync(path.join(root, "app/heritage/marwari-revival/page.tsx")));
  const page = read("app/heritage/marwari-revival/page.tsx");
  assert.match(page, /if \(!CUSTODIANS_PUBLISHED\) notFound\(\);/, "answers not found until published");
  assert.match(page, /CUSTODIANS_PUBLISHED \? \{\} : \{ robots: \{ index: false, follow: false \} \}/, "not indexed until published");
  // The fact-check is recorded, and publishing is refused while any of its rows still waits on the owner.
  const audit = read("docs/audits/PRELAUNCH-FACT-CHECK.md");
  const table = audit.slice(audit.indexOf("## Custodians of the Line"));
  assert.ok(table.length > 100, "fact-check section present");
  const pending = (table.match(/\| Decide:/g) ?? []).length;
  assert.ok(!(status.CUSTODIANS_PUBLISHED && pending > 0), `CUSTODIANS_PUBLISHED is true while ${pending} fact-check rows await the owner`);
  const heritage = site.navMenus.find((m) => m.label === "Heritage");
  const inMenu = heritage.columns.some((c) => c.links.some((l) => l.href === route));
  const sub = site.subpages.find((s) => s.href === route);
  const inIndex = site.siteIndexSections().some((sec) => sec.links.some((l) => l.href === route));
  if (status.CUSTODIANS_PUBLISHED) {
    assert.deepEqual(sub && { title: sub.title, chapter: sub.chapter }, { title: "Custodians of the Line", chapter: "/legend" });
    assert.equal(site.reelNo(route), 1);
    assert.ok(inMenu && inIndex, "listed in the Heritage menu and the site index");
    assert.ok(compass.stops.some((s) => s.href === route), "the compass's heritage stop");
  } else {
    assert.equal(sub, undefined, "not a listed sub-page yet");
    assert.ok(!inMenu && !inIndex, "not in the Heritage menu or the site index yet");
    assert.ok(!compass.stops.some((s) => s.href === route), "the compass points elsewhere meanwhile");
    assert.ok(compass.stops.some((s) => s.href === "/history/marwar"), "the heritage stop opens Marwar Heritage meanwhile");
  }
  assert.match(read("app/sitemap.ts"), /\.\.\.\(CUSTODIANS_PUBLISHED \? \[CUSTODIANS_ROUTE\] : \[\]\)/, "the sitemap follows the switch");
});

test("the published Custodians copy carries the corrections the fact-check required", () => {
  const text = JSON.stringify(custodians);
  // Points public sources contradict or do not support (docs/audits/PRELAUNCH-FACT-CHECK.md): never on the page.
  for (const banned of [/Bonnie Sir/, /Secretary General/, /Sindhi/, /(?<!S\.)A\.H\.A\.A\./, /co-founder/i]) {
    assert.doesNotMatch(text, banned, String(banned));
  }
  assert.equal(custodians.tribute.known, "“Bonnie”");
  assert.deepEqual(custodians.tribute.facts.find((f) => f.k === "IHSI")?.v, "Founder member");
  assert.match(custodians.tribute.facts.find((f) => f.k === "Breeds").v, /Manipuri · Spiti · Zanskari/);
  assert.match(text, /Sh\. S\.A\.H\.A\.A\. Imam/);
  assert.match(text, /an early associate of the society/);
  // What the chairman wrote and the sources support stays verbatim.
  assert.match(text, /pioneering equestrian safaris via Dundlod Safaris \(since 1985\)/);
  assert.match(text, /All India Marwari Horse Society \(founded in 1998/);
  const audit = read("docs/audits/PRELAUNCH-FACT-CHECK.md");
  assert.match(audit, /### Changes made to the chairman's copy/);
});

test("the polo and tent pegging copy carries no unsourced figures; the scripts stay internal", () => {
  const text = JSON.stringify(council.revival);
  for (const banned of [/99\s?%/, /6\s?[–-]\s?12 months?/i, /hundreds of cadets/i, /certified instructors/i, /commercially/i]) {
    assert.doesNotMatch(text, banned, String(banned));
  }
  assert.equal(council.revival.compare.rows.length, 3);
  assert.deepEqual([...council.revival.compare.columns], ["Polo", "Tent pegging (Nezabazi)"]);
  assert.deepEqual(council.revival.audiences.blocks.map((b) => b.id), ["schools", "cadets", "parents"]);
  const page = read("app/stpci/page.tsx");
  assert.match(page, /<table/);
  assert.match(page, /<AudienceTabs/);
  assert.doesNotMatch(page, /Right now in India, everyone talks about polo/);
  assert.match(read("docs/reference/stpci-scripts.md"), /Right now in India, everyone talks about polo/);
  // Tabs: roving tabindex and arrow keys (house rule).
  const tabs = read("components/sections/stpci/AudienceTabs.tsx");
  assert.match(tabs, /role="tablist"/);
  assert.match(tabs, /ArrowRight/);
  assert.match(tabs, /tabIndex=\{active === i \? 0 : -1\}/);
});

test("the Chapter Compass sits inside the home's closing section and shows each page's real chapter number and title", () => {
  const close = read("components/sections/home/HomeClose.tsx");
  const finale = close.slice(close.indexOf("export function Finale"), close.indexOf("function FinaleFrame"));
  assert.match(finale, /<ChapterCompass \/>/, "inside the Finale section");
  assert.match(close, /chapterFor\(s\.href\)/);
  assert.match(close, /numberedPage\(s\.href\)/);
  // The home stays at eight sections.
  const page = read("app/page.tsx");
  const sections = ["<Hero", "<HomeDifference", "<Instrument", "<Doors", "<HomePassport", "<HomeCircuit", "<HomeCommand", "<Finale"];
  for (const s of sections) assert.ok(page.includes(s), s);
  assert.doesNotMatch(page, /<ChapterCompass/);
  assert.equal(compass.stops.length, 5);
  for (const s of compass.stops) {
    const chapter = site.chapterFor(s.href);
    assert.ok(chapter, `${s.href} belongs to a chapter`);
    assert.ok(site.numberedPage(s.href) || site.subpages.some((p) => p.href === s.href), `${s.href} has a site title`);
  }
  assert.doesNotMatch(JSON.stringify(compass), /"0[1-5]\./, "the compass never numbers its own list");
});

test("the NFC card link forwards to the home page and is attributed", () => {
  const config = read("next.config.mjs");
  assert.match(config, /\{ source: "\/card", destination: "\/\?utm_source=nfc&utm_medium=card", permanent: false \}/);
  assert.match(read("app/layout.tsx"), /<FirstTouch \/>/);
  assert.match(read("components/sections/shared/LeadFormExtras.tsx"), /export function rememberFirstTouch\(\)/);
});

test("the official number is the same in site.ts, the footer, /contact and the schema; social slots show only when live", () => {
  assert.equal(site.entity.phone, "+91 94922 79786");
  assert.equal(site.entity.phoneHref, "tel:+919492279786");
  assert.match(read("components/site/Footer.tsx"), /\{entity\.phone\}/);
  assert.match(read("app/contact/page.tsx"), /\{entity\.phone\}/);
  assert.match(read("lib/seo/schema.ts"), /telephone: entity\.phone/);
  assert.deepEqual(site.social.map((s) => s.id), ["instagram", "youtube", "linkedin", "facebook"]);
  assert.equal(site.liveSocial().length, site.social.filter((s) => s.url.startsWith("https://")).length);
  assert.match(read("components/site/Footer.tsx"), /liveSocial\(\)\.length > 0 &&/);
});

test("no public page names the revenue share (the figures and the MOU stay behind the board access code)", () => {
  const allowed = new Set(["lib/content/board-terms.ts", "lib/content/mou.ts", "app/schools/access/proposal.tsx"]);
  const walk = (dir) =>
    readdirSync(path.join(root, dir)).flatMap((f) => {
      const p = `${dir}/${f}`;
      return statSync(path.join(root, p)).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) ? [p] : [];
    });
  const files = [...walk("lib/content"), ...walk("components"), ...walk("app")].filter(
    (f) => !allowed.has(f) && !f.includes("/admin") && !f.includes("YieldCalculator") && !f.includes("app/schools/mou"),
  );
  for (const f of files) {
    // Visible strings only: comments may explain why the wording is gone.
    const code = read(f).replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
    assert.doesNotMatch(code, /revenue[\s-]share/i, f);
  }
});
