// End-to-end smoke test against a PRODUCTION build (`npm run build` first). Synthetic data only.
// Starts `next start` itself with a loopback lead receiver as LEAD_WEBHOOK_URL, so no external system is contacted.
// Checks: every sitemap route + private/sample/404 routes respond; no page errors or CSP violations; security
// headers; robots default; lead form consent, delivery, attribution and double-click de-duplication; verify states;
// skip link is the first keyboard stop; mobile menu opens at 390 px.
// Playwright is resolved from BSAH_PLAYWRIGHT_MODULE, then from the project, then from a global install.
//   usage: node scripts/e2e-smoke.mjs            (writes output/e2e/results.json and screenshots)
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createHash, randomBytes } from "node:crypto";

const require = createRequire(import.meta.url);
async function loadPlaywright() {
  for (const id of [process.env.BSAH_PLAYWRIGHT_MODULE, "playwright", "/opt/npm-tools/node_modules/playwright"].filter(Boolean)) {
    try { return require(id); } catch {}
  }
  throw new Error("Playwright not found. Set BSAH_PLAYWRIGHT_MODULE to an installed playwright package.");
}
const { chromium } = await loadPlaywright();
const OUT = "output/e2e";
await mkdir(OUT, { recursive: true });
const PORT = Number(process.env.BSAH_E2E_PORT || 3123);
const BASE = `http://127.0.0.1:${PORT}`;

// ---- loopback lead receiver
const leads = [];
// 29 Nov 2026: the School Board & Partnership Brief (and the draft MOU) open with a board access code; the test server gets its own
const BOARD_CODE = `qa-board-${randomBytes(12).toString("hex")}`;
const BOARD_ENV = {
  TRUSTEE_SESSION_SECRET: randomBytes(32).toString("hex"),
  TRUSTEE_INVITATIONS_JSON: JSON.stringify([{ id: "board", institution: "School Board", codeHash: createHash("sha256").update(BOARD_CODE).digest("hex"), expiresAt: "2099-01-01T00:00:00Z" }]),
};
const receiver = createServer(async (req, res) => {
  let body = "";
  for await (const c of req) body += c;
  try { leads.push(JSON.parse(body)); } catch { leads.push(body); }
  res.writeHead(200, { "content-type": "application/json" });
  res.end("{}");
});
await new Promise((r) => receiver.listen(0, "127.0.0.1", r));
const hookUrl = `http://127.0.0.1:${receiver.address().port}/lead`;

// ---- production server (refuse to reuse a stale server: its build and in-memory rate limits would skew results)
try { await fetch(`${BASE}/robots.txt`); throw new Error(`port ${PORT} is already in use; stop that server first`); } catch (e) { if (String(e.message).includes("already in use")) throw e; }
const server = spawn("npx", ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
  detached: true, // own process group, so the whole tree (npx → next-server) is stopped at the end
  env: { ...process.env, ...BOARD_ENV, LEAD_WEBHOOK_URL: hookUrl, SUPABASE_URL: "", SUPABASE_PUBLISHABLE_KEY: "", NEXT_PUBLIC_ALLOW_INDEXING: "", NODE_ENV: "production" },
  stdio: ["ignore", "pipe", "pipe"],
});
let serverLog = "";
server.stdout.on("data", (d) => (serverLog += d));
server.stderr.on("data", (d) => (serverLog += d));
for (let i = 0; i < 120; i++) {
  try { if ((await fetch(`${BASE}/robots.txt`)).ok) break; } catch {}
  await new Promise((r) => setTimeout(r, 500));
}

const results = [];
/** Opens the board brief in this page's context (the session cookie then covers /schools/mou). */
const unlockBoard = async (page) => {
  await page.goto(`${BASE}/schools/access`, { waitUntil: "domcontentloaded" });
  await page.fill("#institutional-passcode", BOARD_CODE);
  await page.getByRole("button", { name: "Open the brief" }).click();
  await page.getByRole("heading", { name: "The partnership terms" }).waitFor({ timeout: 20000 });
};
const record = (name, pass, detail = "") => { results.push({ name, pass, detail }); console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  [${detail}]` : ""}`); };
const check = async (name, fn) => { try { const d = await fn(); record(name, true, typeof d === "string" ? d : ""); } catch (e) { record(name, false, e.message.split("\n")[0]); } };

// BSAH_E2E_CHANNEL=chrome drives the installed Google Chrome when Playwright's own Chromium is not downloaded (a Mac without it)
const browser = await chromium.launch(process.env.BSAH_E2E_CHANNEL ? { channel: process.env.BSAH_E2E_CHANNEL } : {});
const newPage = async (viewport = { width: 1440, height: 900 }, reducedMotion = "no-preference") => {
  const context = await browser.newContext({ viewport, reducedMotion });
  // The home page is tested as a returning visitor: neither the loader nor the first-visit intro film (tests/intro.test.mjs) covers it.
  await context.addInitScript(() => { try { sessionStorage.setItem("bsah-loaded", "1"); } catch {} try { sessionStorage.setItem("bsah-intro-seen", "1"); } catch {} });
  // External media/fonts are not needed for these checks and may be unreachable from CI; fail them fast.
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  const page = await context.newPage();
  const problems = { errors: [], csp: [] };
  page.on("pageerror", (e) => problems.errors.push(e.message));
  page.on("console", (m) => { const t = m.text(); if (/Content Security Policy|Refused to (load|execute|connect|frame|apply)/i.test(t)) problems.csp.push(t.slice(0, 200)); });
  return { page, context, problems };
};

try {
  // ---- headers and robots
  await check("security headers present on /", async () => {
    const h = (await fetch(`${BASE}/`)).headers;
    for (const k of ["content-security-policy", "x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy", "strict-transport-security"]) assert.ok(h.get(k), `missing ${k}`);
    assert.equal(h.get("x-powered-by"), null);
    assert.match(h.get("content-security-policy"), /frame-ancestors 'none'/);
  });
  await check("robots.txt blocks indexing unless NEXT_PUBLIC_ALLOW_INDEXING=1", async () => {
    assert.match(await (await fetch(`${BASE}/robots.txt`)).text(), /Disallow: \//);
  });
  await check("health probe: shallow answers 200, deep reports the missing database setting, never cached", async () => {
    const shallow = await fetch(`${BASE}/api/health`);
    assert.equal(shallow.status, 200);
    assert.match(shallow.headers.get("cache-control") || "", /no-store/);
    assert.match(shallow.headers.get("x-robots-tag") || "", /noindex/);
    const s = await shallow.json();
    assert.equal(s.ok, true);
    assert.equal(s.service, "bsah-web");
    assert.equal(s.db, undefined, "the shallow check never touches the database");
    const deep = await (await fetch(`${BASE}/api/health?deep=1`)).json();
    assert.equal(deep.db, "not_configured");
    return "shallow 200, deep not_configured";
  });

  // ---- route sweep
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const routes = [...xml.matchAll(/<loc>https:\/\/blackstallion\.academy([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  await check(`sitemap lists routes (${routes.length})`, async () => assert.ok(routes.length >= 30));
  const extra = ["/verify/BSAH-2026-HYD-042", "/schools/access", "/admissions", "/pay"];
  const sweep = [];
  for (const path of [...routes, ...extra]) {
    const { page, context, problems } = await newPage();
    let status = 0;
    try {
      const res = await page.goto(BASE + path, { waitUntil: "domcontentloaded", timeout: 45000 });
      status = res?.status() ?? 0;
      await page.waitForTimeout(1200);
    } catch (e) { problems.errors.push(`navigation: ${e.message.split("\n")[0]}`); }
    sweep.push({ path, status, errors: problems.errors, csp: problems.csp });
    await context.close();
  }
  // A 3D model that is simply absent from this checkout (media is not in git) is an environment gap, not a code
  // failure: the scenes now degrade without crashing. Anything else is a failure.
  const { existsSync } = await import("node:fs");
  const missingAsset = (msg) => { const m = /Could not load (\/models\/[^:]+):/.exec(msg); return m && !existsSync(`public${m[1]}`); };
  const envNotes = new Set();
  for (const r of sweep) r.errors = r.errors.filter((e) => (missingAsset(e) ? (envNotes.add(/\/models\/[^:]+/.exec(e)[0]), false) : true));
  if (envNotes.size) record(`environment: ${envNotes.size} 3D model file(s) absent from this checkout (pages degraded without crashing)`, true, [...envNotes].join(", "));
  const bad = sweep.filter((r) => r.status !== 200 || r.errors.length || r.csp.length);
  record(`route sweep: ${sweep.length} routes 200 with no page errors or CSP violations`, bad.length === 0, bad.map((b) => `${b.path} ${b.status} ${[...b.errors, ...b.csp].join(" | ").slice(0, 160)}`).join(" ; "));
  await check("no route fell back to the error boundary", async () => {
    const crashed = [];
    for (const path of routes) {
      const { page, context } = await newPage();
      await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
      for (let i = 0; i < 4; i++) { await page.mouse.wheel(0, 1600); await page.waitForTimeout(400); }
      if (await page.getByText("slipped the gate").count()) crashed.push(path);
      await context.close();
    }
    assert.deepEqual(crashed, []);
  });
  await check("unknown route returns 404 with the 'was cut' page", async () => {
    const { page, context } = await newPage();
    const res = await page.goto(`${BASE}/no-such-reel`, { waitUntil: "domcontentloaded" });
    assert.equal(res.status(), 404);
    assert.ok(await page.getByText("was cut.").first().isVisible());
    await context.close();
  });

  // ---- 29 Nov 2026: the board brief is locked without the code, shows the slabs with it; public pages carry no revenue-share figures
  // 29 Nov 2026 review: the first version passed the HTML check below while the slab table sat in public JS chunks, because client
  // components imported the module that held it. So the terms are now looked for in everything a visitor without the code can load:
  // the HTML, the RSC payload, every script those pages link, and every file of the build's public static output.
  const BOARD_TERMS = /25–30%|\b25\s*%\s*\/\s*30\s*%|Slab I\b|Slab II|net monthly tuition pool|4-tier insurance|from 76 active cadets|OpEx & fleet|shares? (in )?the tuition|volume-linked share|share of (the )?(net )?(collected )?(base )?tuition/i;
  await check("board terms: absent from every public page, its RSC payload, its scripts and the whole .next/static output", async () => {
    const scripts = new Set();
    for (const path of ["/", "/schools", "/schools/access", "/schools/mou", "/contact", "/parents", "/fleet", "/command", "/sovereign-ledger", "/schools/zone-01b-begumpet"]) {
      const html = await (await fetch(BASE + path)).text();
      assert.doesNotMatch(html, BOARD_TERMS, `${path} HTML leaks the terms`);
      const rsc = await (await fetch(BASE + path, { headers: { RSC: "1" } })).text();
      assert.doesNotMatch(rsc, BOARD_TERMS, `${path} RSC payload leaks the terms`);
      for (const m of html.matchAll(/<script[^>]+src="([^"]+\.js[^"]*)"/g)) scripts.add(m[1]);
    }
    for (const src of scripts) {
      const js = await (await fetch(new URL(src, BASE))).text();
      assert.doesNotMatch(js, BOARD_TERMS, `${src} leaks the terms`);
    }
    const { readdir, readFile } = await import("node:fs/promises");
    const files = (await readdir(".next/static", { recursive: true })).filter((f) => /\.(js|json|txt|rsc)$/.test(f));
    for (const f of files) assert.doesNotMatch(await readFile(`.next/static/${f}`, "utf8"), BOARD_TERMS, `.next/static/${f} leaks the terms`);
    return `${scripts.size} linked scripts, ${files.length} static files clean`;
  });

  // ---- 30 Nov 2026 (Chapter 13, third review): the owner's address for the network, and the folded 01C page, redirect.
  await check("chapter 13: /schools/network and the old 01C Gachibowli page redirect", async () => {
    const net = await fetch(`${BASE}/schools/network`, { redirect: "manual" });
    assert.equal(net.status, 307, "/schools/network is a temporary redirect");
    assert.match(net.headers.get("location") ?? "", /\/schools#network$/);
    const old = await fetch(`${BASE}/schools/zone-01c-gachibowli`, { redirect: "manual" });
    assert.equal(old.status, 308, "the folded 01C page is a permanent redirect");
    assert.match(old.headers.get("location") ?? "", /\/schools\/zone-01b-begumpet$/);
    const hub = await (await fetch(`${BASE}/schools/zone-01b-begumpet`)).text();
    assert.match(hub, /Planned corridor · not a campus/, "the hub page says it is a planned corridor");
    assert.doesNotMatch(hub, /hub visit\./, "no visit booking for a campus that does not exist");
  });

  await check("board brief: locked without the code, open with it; the calculator steps from 25% to 30% at 76 cadets", async () => {
    const { page, context } = await newPage();
    await page.goto(`${BASE}/schools/access`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Request a board access code" }).waitFor({ timeout: 15000 });
    await unlockBoard(page);
    await page.getByText("Slab II — Flagship").waitFor();
    const slider = page.getByRole("slider", { name: "Active monthly cadets" });
    await slider.fill("75");
    assert.match(await page.locator("dl[aria-live]").innerText(), /share \(25%\)/);
    await slider.fill("76");
    assert.match(await page.locator("dl[aria-live]").innerText(), /share \(30%\)/);
    // the live MOU draft gets its commercial clauses from the server only in a board session
    await page.goto(`${BASE}/schools/mou`, { waitUntil: "domcontentloaded" });
    await page.getByText(/30% from 76 active cadets/).first().waitFor({ timeout: 15000 });
    await context.close();
  });

  // ---- lead form on the MOU generator: consent required, delivered once, attribution recorded
  await check("MOU form: refused without consent, nothing delivered", async () => {
    const { page, context } = await newPage();
    await unlockBoard(page);
    await page.goto(`${BASE}/schools/mou?utm_source=qa_flyer&utm_medium=qr`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await page.fill("#mou-school", "Synthetic QA School");
    await page.fill("#mou-trustee", "QA Trustee");
    await page.fill("#mou-email", "qa@example.test");
    const before = leads.length;
    await page.getByRole("button", { name: /Send to the BSAH board office/i }).click();
    await page.waitForTimeout(1500);
    const consentBox = page.locator('input[name="consent"]');
    const invalidNative = await consentBox.evaluate((el) => !el.checkValidity());
    assert.ok(invalidNative || (await page.getByText(/confirm consent/i).count()) > 0, "consent not enforced");
    assert.equal(leads.length, before);
    await context.close();
  });
  await check("MOU form: consented submission delivered exactly once (double click) with attribution", async () => {
    const { page, context } = await newPage();
    await unlockBoard(page);
    await page.goto(`${BASE}/schools/mou?utm_source=qa_flyer&utm_medium=qr`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await page.fill("#mou-school", "Synthetic QA School");
    await page.fill("#mou-trustee", "QA Trustee");
    await page.fill("#mou-email", "qa@example.test");
    await page.check('input[name="consent"]');
    const before = leads.length;
    const button = page.getByRole("button", { name: /Send to the BSAH board office/i });
    await button.dblclick();
    await page.getByText(/Received|Already received/).first().waitFor({ timeout: 15000 });
    await page.waitForTimeout(1000);
    const delivered = leads.slice(before);
    assert.equal(delivered.length, 1, `delivered ${delivered.length}`);
    assert.equal(delivered[0].consent, true);
    assert.equal(delivered[0].attribution.utm_source, "qa_flyer");
    assert.equal(delivered[0].attribution.path, "/schools/mou");
    assert.match(delivered[0].idempotencyKey, /^[a-f0-9]{36}$/);
    await page.screenshot({ path: `${OUT}/mou-sent-1440.png` });
    await context.close();
    return `1 delivery, idem ${delivered[0].idempotencyKey.slice(0, 8)}…`;
  });

  // ---- student vote (/vote, owner, 1 Dec 2026): anonymous, so the delivered vote carries no name, e-mail or phone
  await check("vote: an anonymous vote is delivered once with its campaign tags", async () => {
    const { page, context } = await newPage({ width: 390, height: 844 });
    await page.goto(`${BASE}/vote?utm_source=meta&utm_campaign=school-vote`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    await page.locator('label:has(input[name="vote"][value="yes"])').click();
    await page.fill('input[name="school"]', "Synthetic QA School");
    await page.fill('input[name="city"]', "Hyderabad");
    await page.selectOption('select[name="classLevel"]', "9");
    await page.check('input[name="consent"]');
    const before = leads.length;
    await page.getByRole("button", { name: /Cast my vote/i }).dblclick();
    await page.getByText(/Vote counted|Already counted/).first().waitFor({ timeout: 15000 });
    await page.waitForTimeout(1000);
    const delivered = leads.slice(before);
    assert.equal(delivered.length, 1, `delivered ${delivered.length}`);
    assert.equal(delivered[0].gate, "vote");
    assert.deepEqual(delivered[0].fields, { vote: "yes", school: "Synthetic QA School", city: "Hyderabad", class: "9" });
    assert.equal(delivered[0].attribution.utm_source, "meta");
    assert.doesNotMatch(JSON.stringify(delivered[0]), /"(name|email|phone)"/);
    await page.screenshot({ path: `${OUT}/vote-sent-390.png` });
    await context.close();
    return "1 anonymous delivery";
  });

  // ---- verify
  await check("verify: sample code shows the labelled sample record", async () => {
    const { page, context } = await newPage();
    await page.goto(`${BASE}/verify`, { waitUntil: "domcontentloaded" });
    const input = page.getByLabel("Passport code").first();
    await input.fill("BSAH-2026-HYD-042");
    await page.getByRole("button", { name: /^Verify$/ }).first().click();
    await page.getByText(/Sample record · demo data/).first().waitFor({ timeout: 15000 });
    await context.close();
  });
  await check("verify: unknown code says the registry is not connected (no invented record)", async () => {
    const { page, context } = await newPage();
    await page.goto(`${BASE}/verify`, { waitUntil: "domcontentloaded" });
    await page.getByLabel("Passport code").first().fill("BP-0123456789ABCDEF");
    await page.getByRole("button", { name: /^Verify$/ }).first().click();
    await page.getByText(/live registry is not connected yet/).first().waitFor({ timeout: 15000 });
    await context.close();
  });

  // ---- Sovereign Passport (engineering directive, 30 Nov 2026). Without database keys the page must say the registry is not
  // connected (never invent a record); a malformed code is "Not recognised"; a token typed at /verify is forwarded to /p/<token>.
  await check("passport: /p/<token> answers honestly without a registry; malformed codes are not recognised; /verify forwards", async () => {
    const { page, context } = await newPage();
    let res = await page.goto(`${BASE}/p/BSAH-HYD-26-8K4M9P`, { waitUntil: "domcontentloaded" });
    if (!res || res.status() !== 200) throw new Error(`/p status ${res?.status()}`);
    await page.getByText(/registry is not connected yet/).first().waitFor({ timeout: 15000 });
    res = await page.goto(`${BASE}/p/not-a-passport`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: /Not recognised/ }).first().waitFor({ timeout: 15000 });
    await page.goto(`${BASE}/verify/BSAH-HYD-26-8K4M9P`, { waitUntil: "domcontentloaded" });
    await page.waitForURL(/\/p\/BSAH-HYD-26-8K4M9P$/, { timeout: 15000 });
    await context.close();
  });
  // 2 Dec 2026 (owner): scene 02's drawn map became the "Across the sea lanes" film (its labels are inside the video), and the Arabian
  // panel beside the narrative became the owner's gallop film. The check follows those two changes.
  await check("legend: the Desert Ancestry section, its sea-lanes film and the gallop film are on /legend; the tribute is on /about", async () => {
    const { page, context } = await newPage();
    await page.goto(`${BASE}/legend`, { waitUntil: "domcontentloaded" });
    await page.locator("#desert-ancestry-h").waitFor({ timeout: 15000 });
    if ((await page.getByText("Breed historians still debate").count()) < 1) throw new Error("the debate line is missing");
    if ((await page.locator('button[aria-label^="Play the film: Across the sea lanes"]').count()) < 1) throw new Error("scene 02's sea-lanes film is missing");
    if ((await page.locator('video[aria-label^="A black horse in harness"]').count()) < 1) throw new Error("the gallop film is missing");
    await page.goto(`${BASE}/about`, { waitUntil: "domcontentloaded" });
    await page.locator("#desert-ancestry-tribute-h").waitFor({ timeout: 15000 });
    await context.close();
  });

claude/brave-mccarthy-ftd7mc
  // ---- homepage film (HeroFilm.tsx). The opening film is the owner's current hero film, a true 2:1 picture, so its band has that
  // shape and the picture fills it edge to edge (no mask, no crop); the controls sit on the foot of the band, nothing in the top 80 px.
  // 17 Nov 2026: the file is `OPENING_FILM` in lib/content/hero-films.ts (since 16 Nov the rider-lesson film, formerly the Marwar film
  // `hero-marwar-*`); the check names that file, so change both together. (The first-visit intro that plays over the page is a different
  // film, lib/content/intro-film.ts: "The Lineage" since 17 Nov.) The older original film (white horse) is gone (owner, 11 Nov 2026).
  // 1 Dec 2026 (owner): the Marwari film left the home page for /legend (chapter 01), played whole again (63.3 s, its own end card
  // restored: lib/content/hero-films.ts MARWARI_FILM). The home page keeps no film; the older films stay gone.
  await check("film: the Marwari film plays on /legend, untrimmed; the home page has no hero film (owner, 1 Dec 2026)", async () => {

  // ---- the opening film (HeroFilm.tsx). 2 Dec 2026 (owner): it moved from the home page to /legend (Chapter 01, after the origins), where
  // it renders as section#opening-film. It is still the owner's hero film (`OPENING_FILM` in lib/content/hero-films.ts, the rider-lesson
  // film), a true 2:1 band filled edge to edge, controls on the foot of the band. The home page carries no film any more, and the older
  // original film (white horse, `hero-main-*`) stays gone (owner, 11 Nov 2026). Change the file name here and there together.
  await check("film: the opening film is on /legend as a 2:1 band; the home page carries no hero film (owner, 2 Dec 2026)", async () => { main
    const { page, context } = await newPage({ width: 1440, height: 900 });
    await page.goto(`${BASE}/legend`, { waitUntil: "domcontentloaded" });
    const film = page.locator("section#opening-film");
    await film.waitFor({ timeout: 15000 });
    await film.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    const m = await film.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const srcs = [...el.querySelectorAll("source, video")].map((x) => x.getAttribute("src") || "");
      return { video: Boolean(el.querySelector("video")), ratio: r.width / r.height, opening: srcs.some((x) => /hero-rider-lesson(-mobile)?\.mp4/.test(x)) };
    });
    assert.ok(m.video && m.opening, "the opening film is on /legend");
    assert.ok(Math.abs(m.ratio - 2) < 0.1, `its band is 2:1 (got ${m.ratio.toFixed(2)})`);
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(800);
<<<<< claude/brave-mccarthy-ftd7mc
    const home = await page.evaluate(() => ({
      film: Boolean(document.querySelector("section#top video, section#marwari-film")),
      old: [...document.querySelectorAll("source")].some((x) => /hero-(main|rider-lesson|marwar)-?/.test(x.getAttribute("src") || "")),
    }));
    assert.ok(!home.film && !home.old, "the home page plays no hero film");
    await page.goto(`${BASE}/legend`, { waitUntil: "domcontentloaded" });
    await page.locator("section#marwari-film").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2500);
    const legend = await page.evaluate(() => {
      const film = document.querySelector("section#marwari-film");
      const srcs = [...(film?.querySelectorAll("source") ?? [])].map((x) => x.getAttribute("src") || "");
      return {
        film: Boolean(film?.querySelector("video")),
        full: srcs.some((x) => /marwari-film-full(-mobile)?\.mp4/.test(x)),
        state: film?.getAttribute("data-playback"),
        h264: document.createElement("video").canPlayType('video/mp4; codecs="avc1.640028"') !== "",
      };
    });
    assert.ok(legend.film && legend.full, "the untrimmed Marwari film is on /legend");
    if (legend.h264) assert.notEqual(legend.state, "failed", `film state ${legend.state}`);
=======
    const home = await page.evaluate(() => {
      const srcs = [...document.querySelectorAll("source, video")].map((x) => x.getAttribute("src") || "");
      return { opening: srcs.some((x) => /hero-rider-lesson(-mobile)?\.mp4/.test(x)), old: Boolean(document.querySelector("section#first-film")) || srcs.some((x) => /hero-main-/.test(x)) };
    });
    assert.ok(!home.opening, "the home page no longer carries the opening film");
    assert.ok(!home.old, "the older original film is no longer on the page");
    await context.close();
  });

  // 17 Nov 2026: a 12 s load watchdog once showed "The film is unavailable" on a healthy film that had simply not started yet. The
  // first-visit intro that used to hold it lives on the home page only, so since the film moved to /legend (2 Dec 2026) the guard is
  // that, after more than 12 s on screen, a browser that can play H.264 never reports the film as failed.
  await check("film: the opening film on /legend is never reported unavailable after 12 s on screen", async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/legend`, { waitUntil: "domcontentloaded" });
    await page.locator("section#opening-film").scrollIntoViewIfNeeded();
    await page.waitForTimeout(13500);
    const { state, h264 } = await page.evaluate(() => ({ state: document.querySelector("section#opening-film")?.dataset.playback, h264: document.createElement("video").canPlayType('video/mp4; codecs="avc1.640028"') !== "" }));
    // A browser build without H.264 cannot play the film at all; only a browser that can play it must not report it unavailable.
    if (h264) assert.notEqual(state, "failed", `film state ${state}`);
 main
    await context.close();
  });

  // 28 Nov 2026 (owner): the 10 s black-horse preface is gone; the first-visit intro is The Lineage from its first frame.
  await check("intro: The Lineage plays at once, with no horse film before it", async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/?intro`, { waitUntil: "domcontentloaded" });
    const h264 = await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640028"') !== "");
    if (!h264) { await context.close(); return; } // a browser build without H.264 cannot play the film
    await page.waitForSelector("[data-intro-film]", { timeout: 20000 });
    await page.waitForFunction(() => { const v = document.querySelector("[data-intro-film] video"); return v && !v.paused && v.currentTime > 0.3; }, null, { timeout: 20000 });
    const r = await page.evaluate(() => [...document.querySelectorAll("[data-intro-film] video")].map((v) => v.currentSrc.split("/").pop()));
    assert.equal(r.length, 1, `videos: ${r.join(", ")}`);
    assert.match(r[0], /^the-lineage/);
    await context.close();
  });

  await check("doctrine: one statement in the editorial serif, two non-overlapping sentences", async () => {
    const { page, context } = await newPage({ width: 390, height: 844 });
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    await page.locator("section#doctrine h1").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    const r = await page.evaluate(() => {
      const h1 = document.querySelector("section#doctrine h1");
      const lines = [...h1.children].map((n) => n.getBoundingClientRect()); // the two sentences
      return { text: h1.textContent.replace(/\s+/g, ""), family: getComputedStyle(h1).fontFamily, count: lines.length, a: lines[0], b: lines[1], overflow: document.documentElement.scrollWidth - innerWidth };
    });
    assert.equal(r.count, 2, "two sentences");
    assert.equal(r.text, "Wedonotteachchildrentoride.Weforgethemtolead.");
    assert.match(r.family, /serifDisplay|Serif_Display|serif_display|Noto/i);
    assert.ok(r.b.top >= r.a.bottom - 2, "sentences do not collide");
    assert.ok(r.overflow <= 1);
  });

  await check("navigation: letter-roll animation on chapter titles (hover)", async () => {
    const { page, context } = await newPage();
    await page.goto(`${BASE}/parents`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /Chapters/ }).click();
    const link = page.getByRole("dialog").getByRole("link", { name: "The Marwari" });
    await link.hover();
    await page.waitForTimeout(900);
    const rolled = await link.evaluate((el) => {
      const rows = el.querySelectorAll("span[aria-hidden] > span");
      const last = rows[rows.length - 1];
      return getComputedStyle(last).transform;
    });
    assert.ok(rolled === "none" || /matrix\(1, 0, 0, 1, 0, 0\)/.test(rolled), `second row in place after hover: ${rolled}`);
    assert.equal(await link.getAttribute("href"), "/legend");
    await context.close();
  });

  await check("moodboard: the public palette section was replaced on 2 Nov 2026 and is no longer on the home page", async () => {
    const { page, context } = await newPage();
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    assert.equal(await page.locator("section[aria-labelledby='atelier-h']").count(), 0);
    await context.close();
  });

  await check("MOU: Download PDF returns a real PDF built from the draft", async () => {
    const { page, context } = await newPage();
    await unlockBoard(page);
    await page.goto(`${BASE}/schools/mou`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1200);
    await page.fill("#mou-school", "Synthetic QA School");
    await page.fill("#mou-trustee", "QA Trustee");
    const [download] = await Promise.all([page.waitForEvent("download", { timeout: 20000 }), page.getByRole("button", { name: "Download PDF" }).click()]);
    const path = await download.path();
    const { readFile } = await import("node:fs/promises");
    const bytes = await readFile(path);
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    assert.match(download.suggestedFilename(), /^bsah-mou-draft-synthetic-qa-school\.pdf$/);
    await context.close();
    return `${bytes.length} bytes`;
  });

  await check("staff console: signed-out visitors are redirected to login; login is noindex", async () => {
    const res = await fetch(`${BASE}/admin`, { redirect: "manual" });
    assert.equal(res.status, 307);
    assert.match(res.headers.get("location"), /\/admin\/login/);
    const login = await fetch(`${BASE}/admin/login`);
    assert.equal(login.status, 200);
    assert.equal(login.headers.get("x-robots-tag"), "noindex, nofollow");
    const { page, context } = await newPage({ width: 390, height: 844 });
    await page.goto(`${BASE}/admin/login?e=unconfigured`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Sign in" }).waitFor();
    await page.getByText(/not configured on this deployment/).waitFor();
    await page.screenshot({ path: `${OUT}/admin-login-390.png` });
    await context.close();
  });

  // ---- keyboard and mobile
  await check("parents form: Step 01 → 02 → 03 with the summary; email-or-phone is asked for on Step 01 (Act II directive)", async () => {
    const { page, context } = await newPage({ width: 390, height: 844 }, "reduce");
    await page.goto(`${BASE}/parents`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /Begin Application/i }).click();
    const form = page.locator("#cadet-admissions form");
    await form.locator('[name="name"]').fill("Test Parent");
    await form.locator('[name="student"]').fill("Test Cadet, 11");
    await form.getByRole("button", { name: /Continue/ }).click();
    assert.match(await form.locator("h3").innerText(), /Tell us about your cadet/, "stays on step 01 without email or phone");
    await form.locator('[name="email"]').fill("parent@example.com");
    await form.getByRole("button", { name: /Continue/ }).click();
    await form.getByText("Step 02 / 03").waitFor({ timeout: 5000 });
    assert.match(await form.locator("h3").innerText(), /campus and riding experience/i);
    await form.locator('[name="zone"]').selectOption({ index: 1 });
    await form.locator('[name="experience"]').selectOption("Some lessons");
    await form.getByRole("button", { name: /Continue/ }).click();
    await form.getByText("Step 03 / 03").waitFor({ timeout: 5000 });
    await form.locator('[name="batch"]').selectOption("Morning");
    const review = await form.getByLabel("Application review").innerText();
    assert.match(review, /Test Cadet, 11/);
    assert.match(review, /Some lessons/);
    assert.match(review, /Morning/, "the batch chosen on step 03 shows in the summary");
    await context.close();
  });
  await check("council: /stpci answers and the footer council seal links to it (Act II directive)", async () => {
    const { page, context } = await newPage();
    const res = await page.goto(`${BASE}/stpci`, { waitUntil: "domcontentloaded" });
    assert.equal(res?.status(), 200);
    await page.goto(`${BASE}/cadets`, { waitUntil: "domcontentloaded" });
    assert.equal(await page.locator('footer a[href="/stpci"]').count(), 1);
    await context.close();
  });
  await check("keyboard: first Tab stop is the skip link", async () => {
    const { page, context } = await newPage();
    await page.goto(`${BASE}/parents`, { waitUntil: "domcontentloaded" });
    await page.keyboard.press("Tab");
    assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ""), /Skip to content/);
    await context.close();
  });
  await check("mobile 390: home and parents render without horizontal overflow; screenshots saved", async () => {
    const { page, context } = await newPage({ width: 390, height: 844 }, "reduce");
    for (const path of ["/", "/parents", "/schools/mou", "/verify"]) {
      await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(800);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert.ok(overflow <= 1, `${path} overflows by ${overflow}px`);
      await page.screenshot({ path: `${OUT}/${path === "/" ? "home" : path.slice(1).replace(/\//g, "-")}-390.png` });
    }
    await context.close();
  });
} finally {
  await browser.close();
  try { process.kill(-server.pid, "SIGTERM"); } catch { server.kill("SIGTERM"); }
  receiver.close();
  const failed = results.filter((r) => !r.pass).length;
  await writeFile(`${OUT}/results.json`, JSON.stringify({ when: new Date().toISOString(), base: BASE, passed: results.length - failed, failed, results, syntheticLeadsReceived: leads.length, limits: ["Chromium emulation on a Linux build machine", "Loopback webhook only; database persistence not exercised", "Remote CDN media may be unreachable from CI; CSP violations are still detected"] }, null, 2));
  console.log(`---- ${results.length - failed} passed, ${failed} failed`);
  if (failed) { console.log(serverLog.slice(-2000)); process.exitCode = 1; }
}
