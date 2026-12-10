#!/usr/bin/env node
// Crawls every URL in the sitemap the way a search engine reads it (plain HTML, no scripts) and checks each page's head:
// HTTP 200, exactly one <h1>, a title (<= 60 characters) and a description (<= 160), the canonical is www + the path,
// no noindex, and every JSON-LD block parses. SEO pass, 9 Dec 2026.
//
//   node scripts/seo-check.mjs --base http://127.0.0.1:3123      (a local production build; also run by e2e-smoke)
//   node scripts/seo-check.mjs --base https://www.blackstallion.academy   (the live site, from a machine that can reach it)
//
// --base is where pages are fetched from; the canonical is always checked against https://www.blackstallion.academy.
import { pathToFileURL } from "node:url";

export const CANONICAL_ORIGIN = "https://www.blackstallion.academy";

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`, "i"))?.[1];

/** Checks one page's HTML; returns a list of problems (empty when the page is ready). */
export function checkHead(html, pathname) {
  const problems = [];
  const head = html.slice(0, html.indexOf("</head>") === -1 ? undefined : html.indexOf("</head>"));
  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  if (!title) problems.push("no <title>");
  else if (title.length > 60) problems.push(`title is ${title.length} characters: "${title}"`);
  const metas = html.match(/<meta[^>]+>/g) ?? [];
  const description = decode(attr(metas.find((m) => /name="description"/.test(m)) ?? "", "content") ?? "");
  if (!description) problems.push("no meta description");
  else if (description.length > 160) problems.push(`description is ${description.length} characters`);
  const robots = metas.filter((m) => /name="robots"/.test(m)).map((m) => attr(m, "content") ?? "").join(",");
  if (/noindex/i.test(robots)) problems.push(`robots meta says ${robots}`);
  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]*>/) ?? [""])[0];
  const want = pathname === "/" ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${pathname}`;
  const href = attr(canonical, "href");
  if (!href) problems.push("no canonical");
  else if (href.replace(/\/$/, "") !== want.replace(/\/$/, "")) problems.push(`canonical is ${href}, expected ${want}`);
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) problems.push(`${h1s} <h1> elements`);
  for (const block of html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) ?? []) {
    try { JSON.parse(block.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "")); } catch { problems.push("a JSON-LD block does not parse"); }
  }
  return problems;
}

/** Fetches the sitemap from `base`, then every page in it; returns { checked, failures: [{ path, problems }] }. */
export async function seoCheck(base) {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!locs.length) throw new Error("the sitemap lists no pages");
  const failures = [];
  for (const loc of locs) {
    const url = new URL(loc);
    if (url.origin !== CANONICAL_ORIGIN) { failures.push({ path: loc, problems: [`sitemap URL is not on ${CANONICAL_ORIGIN}`] }); continue; }
    const res = await fetch(`${base}${url.pathname}`, { headers: { "user-agent": "Mozilla/5.0 (compatible; bsah-seo-check/1.0; Googlebot-like)" }, redirect: "manual" });
    const problems = res.status === 200 ? checkHead(await res.text(), url.pathname) : [`HTTP ${res.status}`];
    if (/noindex/i.test(res.headers.get("x-robots-tag") ?? "") && !/vercel\.app/.test(base)) problems.push(`X-Robots-Tag: ${res.headers.get("x-robots-tag")}`);
    if (problems.length) failures.push({ path: url.pathname, problems });
  }
  return { checked: locs.length, failures };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const i = process.argv.indexOf("--base");
  const base = (i > -1 ? process.argv[i + 1] : "http://127.0.0.1:3000").replace(/\/+$/, "");
  const { checked, failures } = await seoCheck(base);
  for (const f of failures) console.log(`FAIL  ${f.path}\n      ${f.problems.join("\n      ")}`);
  console.log(`${checked - failures.length}/${checked} pages ready for search engines (${base})`);
  if (failures.length) process.exitCode = 1;
}
