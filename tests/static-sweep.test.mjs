// Accessibility and SEO static sweep (9 Dec 2026), source-level: what can be proved without a browser.
// Findings and what was not checked: docs/qa/STATIC_SWEEP_2026-12-09.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (rel) => readFileSync(path.join(root, rel), "utf8");
function walk(dir, out = []) {
  for (const name of readdirSync(path.join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(path.join(root, rel)).isDirectory()) walk(rel, out);
    else out.push(rel);
  }
  return out;
}
const appFiles = walk("app");
const sourceFiles = [...appFiles, ...walk("components"), ...walk("lib")].filter((f) => /\.tsx?$/.test(f));
const pages = appFiles.filter((f) => f.endsWith("/page.tsx"));
// Staff screens and developer previews are not public pages.
const publicPages = pages.filter((f) => !f.startsWith("app/admin/") && !f.startsWith("app/dev/"));

/** The page file and every layout above it, nearest first. */
function chain(page) {
  const files = [page];
  let dir = path.posix.dirname(page);
  for (;;) {
    const layout = `${dir}/layout.tsx`;
    if (existsSync(path.join(root, layout))) files.push(layout);
    if (dir === "app") break;
    dir = path.posix.dirname(dir);
  }
  return files;
}

function resolveImport(from, spec) {
  const base = spec.startsWith("@/") ? spec.slice(2) : spec.startsWith(".") ? path.posix.normalize(path.posix.join(path.posix.dirname(from), spec)) : null;
  if (!base) return null;
  return [`${base}.tsx`, `${base}.ts`, `${base}/index.tsx`].find((c) => existsSync(path.join(root, c))) ?? null;
}
/** Source of a page and every component it imports from app/ or components/ (a superset of what renders: branches are not followed). */
function reachableSource(entry) {
  const seen = new Set();
  const stack = [entry];
  let all = "";
  while (stack.length) {
    const f = stack.pop();
    if (seen.has(f)) continue;
    seen.add(f);
    const src = read(f);
    all += `\n${src}`;
    for (const m of src.matchAll(/from\s+["']([^"']+)["']/g)) {
      const r = resolveImport(f, m[1]);
      if (r && (r.startsWith("components/") || r.startsWith("app/") || r.startsWith("lib/registration/"))) stack.push(r);
    }
  }
  return all;
}

test("every public page has a title and, unless it is kept out of search, a description and its own canonical address", () => {
  const problems = [];
  for (const page of publicPages) {
    const files = chain(page);
    const nonRoot = files.filter((f) => f !== "app/layout.tsx");
    const text = nonRoot.map(read).join("\n");
    // /login is a redirect and / takes its metadata from the root layout.
    if (page === "app/login/page.tsx" || page === "app/page.tsx") continue;
    const noindex = /index:\s*false/.test(text);
    if (!/\btitle\b/.test(text)) problems.push(`${page}: no title`);
    if (!noindex && !/\bdescription\b/.test(text)) problems.push(`${page}: no description`);
    // The root layout sets canonical "/" and a child that does not replace `alternates` would inherit it.
    if (!/\bcanonical\b/.test(text)) problems.push(`${page}: no canonical (would inherit "/")`);
  }
  assert.deepEqual(problems, []);
});

test("the home page gets its metadata from the root layout", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /description:/);
  assert.match(layout, /canonical:\s*"\/"/);
});

test("every public page can render a level-one heading (exceptions are listed and explained)", () => {
  // /stills is a noindex test page for three looping films, not in the sitemap or the menus (see its file header).
  const NO_H1_BY_DESIGN = new Set(["app/stills/page.tsx"]);
  const h1 = /<h1\b|\bas=["']h1["']|\bas=\{?["']h1["']\}?|headingAs=["']h1["']|\?\s*["']h1["']|=\s*["']h1["']/;
  const missing = [];
  for (const page of publicPages) {
    if (page === "app/login/page.tsx") continue; // a redirect
    if (NO_H1_BY_DESIGN.has(page)) continue;
    if (!h1.test(reachableSource(page))) missing.push(page);
  }
  assert.deepEqual(missing, []);
});

test("/motion-lab sets its headline as the page's h1 (it was an h2 before 9 Dec 2026)", () => {
  assert.match(read("app/motion-lab/page.tsx"), /<Headline id="motion-h" as="h1"/);
});

test("no element is given a positive tabIndex", () => {
  const offenders = sourceFiles.filter((f) => /tabIndex=\{?["']?[1-9]/.test(read(f)));
  assert.deepEqual(offenders, []);
});

test("every still named in the media manifest has a real description (FilmImage uses it as the alt text)", async () => {
  const { media } = await loadTs("lib/content/media.ts");
  // dustPlume and dustWall are screen-blended texture layers that FilmImage always renders with alt="" (decorative).
  const DECORATIVE = new Set(["dustPlume", "dustWall"]);
  const weak = Object.entries(media)
    .filter(([k, m]) => !DECORATIVE.has(k) && (typeof m.alt !== "string" || m.alt.trim().length < 12))
    .map(([k]) => k);
  assert.deepEqual(weak, []);
});

test("<img> and <Image> tags always carry an alt attribute", () => {
  const offenders = [];
  for (const f of sourceFiles.filter((x) => x.endsWith(".tsx"))) {
    // Comments are blanked (same length) so that a note mentioning "<img>" is not read as a tag.
    const src = read(f).replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " ")).replace(/(^|[^:])\/\/[^\n]*/g, (c, a) => a + " ".repeat(c.length - a.length));
    for (const m of src.matchAll(/<(img|Image)\b/g)) {
      let depth = 0;
      let j = m.index;
      for (; j < src.length; j++) {
        const c = src[j];
        if (c === "{") depth++;
        else if (c === "}") depth--;
        else if (c === ">" && depth === 0) break;
      }
      const tag = src.slice(m.index, j);
      if (!/\balt=/.test(tag) && !/\{\.\.\./.test(tag)) offenders.push(`${f}:${src.slice(0, m.index).split("\n").length}`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("every text input, select and textarea has a label, an aria-label or is a honeypot", () => {
  const offenders = [];
  for (const f of sourceFiles.filter((x) => x.endsWith(".tsx"))) {
    const src = read(f);
    for (const m of src.matchAll(/<(input|select|textarea)\b/g)) {
      let depth = 0;
      let j = m.index;
      for (; j < src.length; j++) {
        const c = src[j];
        if (c === "{") depth++;
        else if (c === "}") depth--;
        else if (c === ">" && depth === 0) break;
      }
      const tag = src.slice(m.index, j);
      if (/type=["']hidden["']/.test(tag) || /aria-hidden/.test(tag) || /\{\.\.\./.test(tag)) continue;
      const before = src.slice(Math.max(0, m.index - 700), m.index);
      const insideLabel = /<label\b(?:(?!<\/label>)[\s\S])*$/.test(before);
      const own = /aria-label(ledby)?=/.test(tag);
      let tied = false;
      if (/\bid=/.test(tag)) tied = src.includes("htmlFor");
      if (!(insideLabel || own || tied)) offenders.push(`${f}:${src.slice(0, m.index).split("\n").length}`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("/p/[token] is kept out of search and does not claim the home page as its canonical address", () => {
  const src = read("app/p/[token]/page.tsx");
  assert.match(src, /index:\s*false/);
  assert.match(src, /canonical:\s*null/);
});

test("the MOU form ties each field's error to its input (aria-describedby to the error line)", () => {
  const src = read("components/sections/schools/MouGenerator.tsx");
  assert.match(src, /aria-describedby=\{fieldError \? `mou-err-\$\{errKey\}` : undefined\}/);
  assert.match(src, /<li key=\{key\} id=\{`mou-err-\$\{key\}`\}>/);
});

test("literal internal links point at a page, a route handler or a redirect", () => {
  const routes = new Set();
  for (const f of appFiles) {
    if (f.endsWith("/page.tsx") || f.endsWith("/route.ts")) routes.add(path.posix.dirname(f).slice(3) || "/");
  }
  const dynamic = [...routes].filter((r) => r.includes("[")).map((r) => new RegExp(`^${r.replace(/\[[^/]+\]/g, "[^/]+")}$`));
  const config = read("next.config.mjs");
  const redirects = [...config.matchAll(/source:\s*["']([^"']+)["']/g)].map((m) => new RegExp(`^${m[1].replace(/:[A-Za-z]+\*?/g, ".*")}$`));
  const STATIC_DIRS = new Set(["media", "brand", "images", "video", "models", "fonts", "audio", "_next", "api", "icons", "data"]);
  const broken = new Set();
  for (const f of sourceFiles) {
    const src = read(f);
    for (const m of src.matchAll(/(?:href|route|to|path|url)\s*[=:]\s*\{?\s*["'`](\/[a-z0-9][a-zA-Z0-9\-_/]*)(?=[?#"'`])/g)) {
      const href = m[1].replace(/\/$/, "");
      if (routes.has(href) || dynamic.some((d) => d.test(href)) || redirects.some((r) => r.test(href))) continue;
      if (STATIC_DIRS.has(href.split("/")[1]) || /\.[a-z0-9]{2,5}$/.test(href)) continue;
      broken.add(`${href} (${f})`);
    }
  }
  assert.deepEqual([...broken], []);
});
