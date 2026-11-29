// Navigation guards (owner's standing rules, CLAUDE.md → Navigation): one numbering for every menu, from
// lib/content/site.ts, and one whole brand lockup (crest + BLACK STALLION + ACADEMY OF HORSEMANSHIP) via <Wordmark />.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const site = await loadTs("lib/content/site.ts");

test("eighteen chapters, numbered 1..18 once each, in three acts", () => {
  const ns = site.chapters.map((c) => c.n);
  assert.deepEqual(ns, Array.from({ length: 18 }, (_, i) => i + 1), "chapter numbers repeat, skip or run out of order");
  assert.equal(site.TOTAL_CHAPTERS, 18);
  assert.deepEqual([...new Set(site.chapters.map((c) => c.act))], ["legend", "citadel", "ledger"], "acts out of order");
  assert.equal(new Set(site.chapters.map((c) => c.title)).size, 18, "two chapters share a title");
});

test("every numbered page belongs to exactly one chapter and carries its number", () => {
  const items = [...site.reels, ...site.tools];
  const listed = site.chapters.flatMap((c) => c.pages);
  assert.equal(new Set(listed).size, listed.length, "a page sits in two chapters");
  assert.deepEqual([...listed].sort(), items.map((r) => r.href).sort(), "chapters and numbered pages disagree");
  for (const r of items) {
    const c = site.chapters.find((x) => x.pages.includes(r.href));
    assert.equal(r.n, c.n, `${r.href} shows ${r.n}, its chapter is ${c.n}`);
    assert.equal(r.act, c.act, `${r.href} sits in act ${r.act}, its chapter in ${c.act}`);
  }
});

test("a one-page chapter and its page share one title", () => {
  const items = [...site.reels, ...site.tools];
  for (const c of site.chapters.filter((x) => x.pages.length === 1)) {
    assert.equal(items.find((r) => r.href === c.pages[0]).title, c.title, `chapter ${c.n} is retitled`);
  }
});

test("every numbered page has one title and one address", () => {
  const items = [...site.reels, ...site.tools];
  assert.equal(new Set(items.map((r) => r.href)).size, items.length, "a page is listed twice");
  assert.equal(new Set(items.map((r) => r.title)).size, items.length, "two pages share a title");
});

test("the footer lists the eighteen chapters once each, with the three verified channels", () => {
  assert.deepEqual(
    site.footerNav.map((l) => [l.n, l.label, l.href]),
    site.chapters.map((c) => [c.n, c.title, c.pages[0]]),
  );
  assert.deepEqual(site.corridors.map((c) => c.email).sort(), [
    "contact@blackstallion.academy",
    "parents@blackstallion.academy",
    "partners@blackstallion.academy",
  ]);
});

test("the header opens the Chapters menu, never Reels", async () => {
  const src = await readFile(path.join(root, "components/site/SiteNav.tsx"), "utf8");
  assert.match(src, />Chapters</);
  assert.doesNotMatch(src, />Reels</);
});

test("no page mentions Mokila (owner, 29 Nov 2026)", async () => {
  const hits = [];
  async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(tsx?|mjs|css|json|html|md)$/.test(e.name) && /mokila/i.test(await readFile(p, "utf8"))) hits.push(p);
    }
  }
  for (const d of ["app", "components", "lib", "public/anatomy"]) await walk(path.join(root, d));
  assert.deepEqual(hits, []);
});

test("the inline wordmark always carries its second line", async () => {
  const dir = path.join(root, "components/brand");
  const file = (await readdir(dir)).find((f) => /^Wordmark\.tsx$/.test(f));
  assert.ok(file, "components/brand/Wordmark.tsx exists");
  const src = await readFile(path.join(dir, file), "utf8");
  const inline = src.slice(src.indexOf('layout === "inline"'));
  assert.match(inline.slice(0, 1200), /Academy of Horsemanship/, "the nav lockup keeps ACADEMY OF HORSEMANSHIP");
});

test("site chrome draws the brand with <Wordmark />, never by hand", async () => {
  const dir = path.join(root, "components/site");
  for (const f of (await readdir(dir)).filter((x) => x.endsWith(".tsx"))) {
    const src = await readFile(path.join(dir, f), "utf8");
    // Visible JSX text "Black Stallion" outside attributes (aria-label, alt, title) means a hand-typed lockup.
    const visible = src.replace(/(aria-label|alt|title|label)=\{?["'`][^"'`]*["'`]\}?/g, "").match(/>\s*Black Stallion\b/gi);
    assert.equal(visible, null, `${f} types the brand name instead of using <Wordmark />`);
  }
});

test("every subject menu shows a numbered page with its own number and title, once per menu", () => {
  const byHref = new Map([...site.reels, ...site.tools].map((r) => [r.href, r]));
  const menus = [
    ...site.navMenus.map((m) => ({ name: `${m.label} menu`, links: m.columns.flatMap((c) => c.links) })),
    { name: "footer small print", links: site.legalNav },
    { name: "primaryNav", links: site.primaryNav },
  ];
  for (const { name, links } of menus) {
    const hrefs = links.map((l) => l.href);
    assert.equal(new Set(hrefs).size, hrefs.length, `${name} lists a page twice`);
    for (const l of links) {
      const page = byHref.get(l.href);
      if (page) {
        assert.equal(l.n, page.n, `${name}: ${l.href} shows number ${l.n}, not ${page.n}`);
        assert.equal(l.label, page.title, `${name}: ${l.href} is titled "${l.label}", not "${page.title}"`);
      } else {
        assert.equal(l.n, undefined, `${name}: ${l.href} is not a numbered page but carries a number`);
      }
    }
  }
});

test("menus never count their own links", async () => {
  const src = await readFile(path.join(root, "components/site/SiteNav.tsx"), "utf8");
  assert.doesNotMatch(src, /starts\[c\]\s*\+\s*k|columnStarts/, "SiteNav numbers menu links by position");
});

test("the subject menus (desktop mega menus and phone groups) list titles only", async () => {
  // Owner, 15 Nov 2026: the menus group pages by subject, so reel numbers jumped (09, 14 | 12, 15) and some rows had none.
  // Numbers belong to the Chapters menu, the footer and each page's chapter mark.
  const src = await readFile(path.join(root, "components/site/SiteNav.tsx"), "utf8");
  assert.doesNotMatch(src, /LinkNumber|pad\(l\.n\)|pad\(link\.n\)/, "a subject menu draws reel numbers again");
});
