// Search-engine readiness (SEO pass, 9 Dec 2026). Owner's decisions: www is the canonical address (the bare domain redirects
// to it), and the production deployment is indexed while previews and local builds are not. These tests pin both, plus the
// sitemap, the noindex routes, the structured data and the plain site index.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (p) => readFileSync(path.join(root, p), "utf8");
const seo = await loadTs("lib/seo/site.ts");
const schema = await loadTs("lib/seo/schema.ts");
const site = await loadTs("lib/content/site.ts");

const WWW = "https://www.blackstallion.academy";

async function withEnv(env, fn) {
  const keys = ["NEXT_PUBLIC_ALLOW_INDEXING", "VERCEL_ENV"];
  const saved = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  try {
    for (const k of keys) {
      if (env[k] === undefined) delete process.env[k];
      else process.env[k] = env[k];
    }
    return await fn();
  } finally {
    for (const k of keys) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k];
    }
  }
}

test("the canonical origin is www, in one place", () => {
  assert.equal(seo.SITE_URL, WWW);
  assert.equal(seo.absoluteUrl("/legend"), `${WWW}/legend`);
  assert.match(read("app/layout.tsx"), /metadataBase: new URL\(SITE_URL\)/);
  // nothing that search engines read may name the bare domain (it 308-redirects to www)
  for (const f of ["app/layout.tsx", "app/robots.ts", "app/sitemap.ts", "app/page.tsx", "lib/seo/schema.ts"]) {
    assert.doesNotMatch(read(f), /https:\/\/blackstallion\.academy/, f);
  }
});

test("indexing: production deployment yes; preview, local and the kill switch no", () => {
  const allowed = seo.indexingAllowed;
  assert.equal(allowed({ VERCEL_ENV: "production" }), true);
  assert.equal(allowed({ VERCEL_ENV: "preview" }), false);
  assert.equal(allowed({ VERCEL_ENV: "development" }), false);
  assert.equal(allowed({}), false, "a local build is never indexed");
  assert.equal(allowed({ VERCEL_ENV: "production", NEXT_PUBLIC_ALLOW_INDEXING: "0" }), false, "0 takes the site out");
  assert.equal(allowed({ NEXT_PUBLIC_ALLOW_INDEXING: "1" }), true);
  assert.equal(allowed({ VERCEL_ENV: "preview", NEXT_PUBLIC_ALLOW_INDEXING: "" }), false);
});

test("robots.txt follows the gate and points at the www sitemap", async () => {
  await withEnv({ VERCEL_ENV: "production" }, async () => {
    const robots = (await loadTs("app/robots.ts")).default();
    assert.equal(robots.sitemap, `${WWW}/sitemap.xml`);
    assert.equal(robots.host, WWW);
    assert.equal(robots.rules[0].allow, "/");
    for (const p of ["/admin", "/account", "/enroll", "/sovereign", "/login", "/p/", "/api/", "/auth/", "/dev/", "/schools/access", "/motion-lab"]) {
      assert.ok(robots.rules[0].disallow.includes(p), p);
    }
  });
  await withEnv({ VERCEL_ENV: "preview" }, async () => {
    assert.deepEqual((await loadTs("app/robots.ts")).default().rules, [{ userAgent: "*", disallow: "/" }]);
  });
});

test("vercel.app hosts, APIs and sign-in returns tell search engines to stay away", () => {
  const cfg = read("next.config.mjs");
  assert.match(cfg, /type: "host", value: "\(\?<sub>\.\*\)\\\\\.vercel\\\\\.app" \}\], headers: \[\{ key: "X-Robots-Tag", value: "noindex, nofollow" \}\]/);
  assert.match(cfg, /\["\/api\/:path\*", "\/auth\/:path\*"\]/);
  const proxy = read("proxy.ts");
  assert.equal((proxy.match(/redirect\.headers\.set\("x-robots-tag", "noindex, nofollow"\)/g) ?? []).length, 2, "both login redirects");
});

test("the sitemap lists public pages on www only, never a noindex page", async () => {
  const entries = (await loadTs("app/sitemap.ts")).default();
  const urls = entries.map((e) => e.url);
  assert.ok(urls.every((u) => u.startsWith(`${WWW}/`)), "every URL on www");
  assert.equal(new Set(urls).size, urls.length, "no duplicates");
  assert.ok(urls.includes(`${WWW}/`));
  for (const p of ["/register", "/site-index", "/parents", "/tournaments"]) assert.ok(urls.includes(`${WWW}${p}`), p);
  for (const p of ["/motion-lab", "/lithos", "/stills", "/worlds/credits", "/schools/access", "/schools/mou", "/login", "/account", "/enroll"]) {
    assert.ok(!urls.includes(`${WWW}${p}`), `${p} is noindex or not canonical`);
  }
  // each listed static page is indexable and names itself as canonical
  for (const u of urls) {
    const p = u.slice(WWW.length) || "/";
    if (p === "/" || /^\/(journal|schools|tournaments)\/[^/]+$/.test(p)) continue;
    const file = `app${p}/page.tsx`;
    assert.ok(existsSync(path.join(root, file)), file);
    const src = read(file);
    // A page behind a publish switch is noindex only while the switch is off (it is not in the sitemap then): that exact pattern is
    // ignored, so a real noindex on a listed page still fails here.
    const switched = src.replace(/\.\.\.\((?:CUSTODIANS|LEGAL_DRAFTS)_PUBLISHED \? \{\} : \{ robots: \{ index: false, follow: false \} \}\)/g, "");
    assert.doesNotMatch(switched, /index: false/, `${p} is in the sitemap but noindex`);
    assert.match(src, /alternates: \{ canonical: /, `${p} sets its own canonical`);
  }
  for (const e of entries.filter((e) => e.url.includes("/journal/"))) assert.match(e.lastModified, /^\d{4}-\d{2}-\d{2}$/);
});

test("private and token pages never claim the home page as their canonical", () => {
  for (const f of ["app/p/[token]/page.tsx", "app/dev/rigs/page.tsx", "app/not-found.tsx"]) assert.match(read(f), /canonical: null/, f);
});

test("structured data: only facts the site states; valid JSON; no invented address, rating or profile", () => {
  const org = schema.organizationJsonLd();
  const web = schema.websiteJsonLd();
  const text = JSON.stringify([org, web, schema.breadcrumbJsonLd([["Journal", "/journal"]]), schema.articleJsonLd({ title: "T", description: "D", path: "/journal/x", date: "2026-10-01" })]);
  // 18 Dec 2026 (chairman's message): an academy and the place it teaches riding; the official number, the same as the footer
  // and /contact; `sameAs` only for profiles that are live in lib/content/site.ts `social` (none yet).
  assert.deepEqual(org["@type"], ["EducationalOrganization", "SportsActivityLocation"]);
  assert.equal(org.telephone, "+91 94922 79786");
  const live = site.social.filter((p) => p.url.startsWith("https://")).map((p) => p.url);
  if (live.length) assert.deepEqual(org.sameAs, live);
  else assert.equal(org.sameAs, undefined);
  assert.equal(org.url, `${WWW}/`);
  assert.equal(org.address.addressLocality, "Hyderabad");
  for (const k of ["streetAddress", "aggregateRating", "review", "foundingDate", "priceRange"]) assert.ok(!text.includes(`"${k}"`), k);
  for (const banned of [/40%/, /300\+/, /tech-neck/i, /zero joint/i, /only 5,000/i, /3rd century/i]) assert.doesNotMatch(text, banned);
  assert.equal(web["@type"], "WebSite");
  assert.ok(web.alternateName.includes("Black Stallion Academy"));
  assert.equal(schema.serializeJsonLd({ a: "</script>" }), '{"a":"\\u003c/script>"}');
  assert.match(read("app/layout.tsx"), /<JsonLd data=\{websiteJsonLd\(\)\} \/>/);
  assert.match(read("app/page.tsx"), /<JsonLd data=\{organizationJsonLd\(\)\} \/>/);
});

test("the site index links every chapter, every merged page and the small print, and is in the footer", async () => {
  const sections = site.siteIndexSections();
  const hrefs = sections.flatMap((s) => s.links.map((l) => l.href));
  // Every static sitemap page is reachable from /site-index by a plain link (no orphans; /worlds is out of the menus by design).
  for (const e of (await loadTs("app/sitemap.ts")).default()) {
    const path = new URL(e.url).pathname;
    if (path === "/" || path === "/site-index" || /^\/(journal|schools|tournaments)\/./.test(path)) continue;
    assert.ok(hrefs.includes(path), `${path} is in the sitemap but not on /site-index`);
  }
  assert.equal(new Set(hrefs).size, hrefs.length, "each page once");
  for (const r of site.reels.filter((r) => r.href !== "/motion-lab")) assert.ok(hrefs.includes(r.href), r.href);
  for (const p of site.subpages) assert.ok(hrefs.includes(p.href), p.href);
  for (const p of ["/equipment", "/gallery", "/vote", "/register", "/about", "/privacy"]) assert.ok(hrefs.includes(p), p);
  // The draft legal pages (/terms, /refunds, /safeguarding) are linked only once counsel signs them off; until then they
  // answer "not found" and stay out of every menu (lib/content/legal-status.ts, owner's rule of 1 Dec 2026).
  const legal = await loadTs("lib/content/legal-status.ts");
  for (const p of legal.LEGAL_DRAFT_PATHS) assert.equal(hrefs.includes(p), legal.LEGAL_DRAFTS_PUBLISHED, p);
  for (const p of ["/account", "/enroll", "/schools/access", "/schools/apply", "/worlds/credits"]) assert.ok(!hrefs.includes(p), p);
  assert.ok(site.legalNav.some((l) => l.href === "/site-index"));
});

test("search engines are given titles within 60 characters and descriptions within 160", async () => {
  const pages = ["about", "anatomy", "app", "cadets", "command", "contact", "curriculum", "director", "equipment", "film", "fleet", "gallery", "journal", "legend", "parents", "privacy", "register", "safety", "schools", "science", "sovereign-ledger", "statue", "stpci", "stride", "tournaments", "verify", "vote", "why", "worlds", "site-index", "icons-of-valour", "horses-of-india-and-the-world", "history/india", "history/marwar", "history/pushkar", "history/world", "story/alexander-bucephalus", "story/pratap-chetak", "story/rani-lakshmibai", "heritage/marwari-revival"];
  const titles = new Set();
  for (const p of pages) {
    const src = read(`app/${p}/page.tsx`);
    const block = src.slice(src.indexOf("export const metadata"));
    const title = block.match(/\n {2}title: "([^"]+)"/)?.[1];
    const description = block.match(/\n {2}description:\s*"((?:[^"\\]|\\.)+)"/)?.[1];
    assert.ok(title, `${p}: title`);
    assert.ok(description, `${p}: description`);
    assert.ok(title.length + " · Black Stallion Academy".length <= 60, `${p}: title "${title}" is too long`);
    assert.ok(description.length >= 100 && description.length <= 160, `${p}: description is ${description.length} characters`);
    assert.ok(!titles.has(title), `${p}: duplicate title`);
    titles.add(title);
  }
  assert.equal(seo.seoTitle("Short"), "Short");
  assert.deepEqual(seo.seoTitle("A title that is long enough to need the absolute form ok"), { absolute: "A title that is long enough to need the absolute form ok" });
  assert.ok(seo.seoTitle("x ".repeat(40)).absolute.length <= 60);
});

test("crawlers skip the intro film and loader, people do not", async () => {
  const { CRAWLER_UA_PATTERN } = await loadTs("lib/opening/crawler.ts");
  const re = new RegExp(CRAWLER_UA_PATTERN, "i");
  assert.doesNotMatch(CRAWLER_UA_PATTERN, /\\/, "no backslashes: it is written into an inline script");
  for (const ua of ["Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "Mozilla/5.0 (compatible; bingbot/2.0)", "Mozilla/5.0 (Linux; Android 6.0.1) Chrome/41 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0;)", "facebookexternalhit/1.1"]) {
    assert.match(ua, re, ua);
  }
  for (const ua of ["Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0 Safari/537.36", "Mozilla/5.0 (Linux; Android 11; moto g) Chrome/131 Mobile Safari/537.36 Chrome-Lighthouse"]) {
    assert.doesNotMatch(ua, re, ua);
  }
});
