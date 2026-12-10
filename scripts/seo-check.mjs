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
    let data;
    try { data = JSON.parse(block.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "")); } catch { problems.push("a JSON-LD block does not parse"); continue; }
    problems.push(...checkJsonLd(data));
  }
  return problems;
}

/** Structural checks on one JSON-LD block (the fields Google's rich results need for the types this site uses). */
export function checkJsonLd(data) {
  const problems = [];
  if (data["@context"] !== "https://schema.org") problems.push(`JSON-LD @context is ${data["@context"]}`);
  const type = data["@type"];
  if (!type) return [...problems, "JSON-LD block has no @type"];
  const www = (u) => typeof u === "string" && u.startsWith(`${CANONICAL_ORIGIN}`);
  if (type === "WebSite" || type === "EducationalOrganization") {
    if (!data.name) problems.push(`${type} has no name`);
    if (!www(data.url)) problems.push(`${type} url is ${data.url}`);
    if (data["@id"] && !www(data["@id"])) problems.push(`${type} @id is ${data["@id"]}`);
  }
  if (type === "EducationalOrganization" && !www(data.logo)) problems.push(`logo is ${data.logo}`);
  if (type === "BreadcrumbList") {
    const items = data.itemListElement ?? [];
    if (items.length < 2) problems.push("BreadcrumbList has fewer than 2 items");
    items.forEach((it, i) => {
      if (it.position !== i + 1) problems.push(`breadcrumb ${i + 1} has position ${it.position}`);
      if (!it.name) problems.push(`breadcrumb ${i + 1} has no name`);
      if (!www(it.item)) problems.push(`breadcrumb ${i + 1} item is ${it.item}`);
    });
  }
  if (type === "Article") {
    for (const k of ["headline", "image", "datePublished", "author", "publisher"]) if (!data[k]) problems.push(`Article has no ${k}`);
    if (data.headline && data.headline.length > 110) problems.push("Article headline is over 110 characters");
  }
  return problems;
}

/** Internal links in a page's server HTML (what a crawler follows without running scripts). */
export function internalLinks(html) {
  const out = new Set();
  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    out.add(href.split("#")[0].split("?")[0] || "/");
  }
  return out;
}

/** Fetches the sitemap from `base`, then every page in it; returns { checked, failures: [{ path, problems }] }. */
export async function seoCheck(base) {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!locs.length) throw new Error("the sitemap lists no pages");
  const failures = [];
  const ua = { "user-agent": "Mozilla/5.0 (compatible; bsah-seo-check/1.0; Googlebot-like)" };
  const sitemapPaths = new Set();
  const linkedFrom = new Map(); // target path -> set of pages linking to it
  for (const loc of locs) {
    const url = new URL(loc);
    if (url.origin !== CANONICAL_ORIGIN) { failures.push({ path: loc, problems: [`sitemap URL is not on ${CANONICAL_ORIGIN}`] }); continue; }
    sitemapPaths.add(url.pathname);
    const res = await fetch(`${base}${url.pathname}`, { headers: ua, redirect: "manual" });
    let problems = [`HTTP ${res.status}`];
    if (res.status === 200) {
      const html = await res.text();
      problems = checkHead(html, url.pathname);
      for (const target of internalLinks(html)) {
        if (target === url.pathname) continue;
        if (!linkedFrom.has(target)) linkedFrom.set(target, new Set());
        linkedFrom.get(target).add(url.pathname);
      }
    }
    if (/noindex/i.test(res.headers.get("x-robots-tag") ?? "") && !/vercel\.app/.test(base)) problems.push(`X-Robots-Tag: ${res.headers.get("x-robots-tag")}`);
    if (problems.length) failures.push({ path: url.pathname, problems });
  }

  // Every internal link target must answer 200, or redirect (at most 2 hops) to a 200.
  const brokenLinks = [];
  for (const [target, from] of linkedFrom) {
    if (sitemapPaths.has(target)) continue; // already fetched with 200 above (or reported)
    let path = target, status = 0;
    for (let hop = 0; hop < 3; hop++) {
      const res = await fetch(`${base}${path}`, { headers: ua, redirect: "manual" });
      status = res.status;
      if (status >= 300 && status < 400 && res.headers.get("location")) { path = new URL(res.headers.get("location"), `${base}${path}`).pathname; continue; }
      break;
    }
    if (status !== 200) brokenLinks.push({ target, status, from: [...from].slice(0, 3) });
  }
  // Pages in the sitemap that no other page links to in plain HTML (a crawler can reach them only through the sitemap).
  const orphans = [...sitemapPaths].filter((p) => p !== "/" && !linkedFrom.has(p));
  return { checked: locs.length, failures, linksChecked: linkedFrom.size, brokenLinks, orphans };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const i = process.argv.indexOf("--base");
  const base = (i > -1 ? process.argv[i + 1] : "http://127.0.0.1:3000").replace(/\/+$/, "");
  const { checked, failures, linksChecked, brokenLinks, orphans } = await seoCheck(base);
  for (const f of failures) console.log(`FAIL  ${f.path}\n      ${f.problems.join("\n      ")}`);
  for (const b of brokenLinks) console.log(`BROKEN LINK  ${b.target} → ${b.status} (from ${b.from.join(", ")})`);
  for (const o of orphans) console.log(`ORPHAN  ${o} (no page links to it)`);
  console.log(`${checked - failures.length}/${checked} pages ready for search engines; ${linksChecked} internal link targets, ${brokenLinks.length} broken; ${orphans.length} orphans (${base})`);
  if (failures.length || brokenLinks.length || orphans.length) process.exitCode = 1;
}
