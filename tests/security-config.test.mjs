// Browser-facing configuration (security audit, 5 Dec 2026): security headers and the content security policy as a production
// build serves them, no wildcard CORS, no source maps, nothing sensitive under public/, development routes closed in production
// and private paths kept out of search engines.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (rel) => readFileSync(path.join(root, rel), "utf8");
function walk(dir, out = [], filter = () => true) {
  for (const name of readdirSync(path.join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(path.join(root, rel)).isDirectory()) walk(rel, out, filter);
    else if (filter(rel)) out.push(rel);
  }
  return out;
}

/** next.config.mjs evaluated as a production build would (fresh process, NODE_ENV=production, not on Vercel). */
function productionConfig() {
  const script = `const c = (await import(${JSON.stringify(path.join(root, "next.config.mjs"))})).default;
    console.log(JSON.stringify({ headers: await c.headers(), poweredByHeader: c.poweredByHeader, sourceMaps: c.productionBrowserSourceMaps ?? false }));`;
  const env = { PATH: process.env.PATH, HOME: process.env.HOME, NODE_ENV: "production", SUPABASE_URL: "https://project.supabase.co" };
  return JSON.parse(execFileSync(process.execPath, ["--input-type=module", "-e", script], { cwd: root, env, encoding: "utf8" }));
}

test("production headers: HSTS, nosniff, frame denial, referrer and opener policies on every path", () => {
  const { headers, poweredByHeader, sourceMaps } = productionConfig();
  const all = headers.find((h) => h.source === "/:path*");
  assert.ok(all, "a rule for every path");
  const get = (k) => all.headers.find((h) => h.key.toLowerCase() === k.toLowerCase())?.value;
  assert.match(get("Strict-Transport-Security") ?? "", /max-age=(\d+); includeSubDomains/);
  assert.ok(Number(get("Strict-Transport-Security").match(/max-age=(\d+)/)[1]) >= 31536000, "HSTS at least a year");
  assert.equal(get("X-Content-Type-Options"), "nosniff");
  assert.equal(get("X-Frame-Options"), "DENY");
  assert.equal(get("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(get("Cross-Origin-Opener-Policy"), "same-origin");
  assert.match(get("Permissions-Policy") ?? "", /camera=\(\), microphone=\(\), geolocation=\(\)/);
  assert.equal(poweredByHeader, false, "no X-Powered-By");
  assert.equal(sourceMaps, false, "no browser source maps in production");
});

test("production CSP: no eval, no wildcard or plain-http sources, framing and plugins off, Spline gone", () => {
  const { headers } = productionConfig();
  const csp = headers.find((h) => h.source === "/:path*").headers.find((h) => h.key === "Content-Security-Policy").value;
  const directives = Object.fromEntries(csp.split(";").map((d) => d.trim().split(/\s+/)).map(([name, ...values]) => [name, values]));
  assert.deepEqual(directives["default-src"], ["'self'"]);
  assert.deepEqual(directives["frame-ancestors"], ["'none'"]);
  assert.deepEqual(directives["object-src"], ["'none'"]);
  assert.deepEqual(directives["base-uri"], ["'self'"]);
  assert.deepEqual(directives["form-action"], ["'self'"]);
  assert.ok("upgrade-insecure-requests" in directives);
  assert.ok(!directives["script-src"].includes("'unsafe-eval'"), "no unsafe-eval in production");
  for (const [name, values] of Object.entries(directives)) {
    for (const v of values) {
      assert.ok(v !== "*" && !/^https?:\/\/\*/.test(v) && !/^\*\./.test(v), `${name}: wildcard ${v}`);
      assert.ok(!v.startsWith("http:"), `${name}: plain http ${v}`);
      assert.ok(v !== "ws:" && v !== "wss:", `${name}: open websockets in production`);
    }
  }
  assert.doesNotMatch(csp, /spline|unpkg/i, "the removed Spline origins stay removed");
});

test("no route handler, the proxy or the configuration answers with a wildcard CORS header", () => {
  // Catches headers.set("Access-Control-Allow-Origin", "*"), { "Access-Control-Allow-Origin": "*" } and
  // { key: "Access-Control-Allow-Origin", value: "*" }. (Vercel's edge adds "*" without credentials on its own; see SECURITY-AUDIT.md.)
  const WILDCARD = /Access-Control-Allow-Origin["']?\s*[,:]\s*(?:value\s*:\s*)?["']\*["']/i;
  for (const sample of [`h.set("Access-Control-Allow-Origin", "*")`, `{ "Access-Control-Allow-Origin": "*" }`, `{ key: "Access-Control-Allow-Origin", value: "*" }`]) {
    assert.match(sample, WILDCARD, sample);
  }
  const files = [...walk("app", [], (f) => /\.(ts|tsx)$/.test(f)), ...walk("lib", [], (f) => /\.(ts|tsx)$/.test(f)), "proxy.ts", "next.config.mjs", "vercel.json"];
  for (const file of files) assert.doesNotMatch(read(file), WILDCARD, file);
  assert.doesNotMatch(read("next.config.mjs") + read("proxy.ts"), /Access-Control-Allow-Credentials/i, "no credentialed CORS anywhere");
});

test("public/ holds no secrets, keys, dumps, archives, environment files or source maps", () => {
  // (*.bin.gz under public/data are the map's compressed geometry, served on purpose)
  const files = walk("public");
  const bad = files.filter((f) => /(^|\/)\.env|\.(pem|key|p12|pfx|sql|sqlite|db|bak|log|map|zip|tar|tgz|7z|rar)$|\.tar\.gz$|(^|\/)\.DS_Store$|id_rsa/i.test(f));
  assert.deepEqual(bad, []);
  for (const f of files.filter((x) => /\.(html|js|json|txt|md|csv)$/i.test(x))) {
    const text = read(f);
    assert.doesNotMatch(text, /sb_secret_[A-Za-z0-9_-]{10,}|re_[A-Za-z0-9]{8,}_[A-Za-z0-9]{8,}|rzp_live_[A-Za-z0-9]{8,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/, f);
    assert.doesNotMatch(text, /"role"\s*:\s*"service_role"/, f);
  }
});

test("development routes are closed in production", () => {
  const dev = walk("app/dev", [], (f) => /\.(ts|tsx)$/.test(f));
  assert.ok(dev.length > 0);
  for (const f of dev) {
    const src = read(f);
    if (/\/page\.tsx$/.test(f)) assert.match(src, /if \(process\.env\.NODE_ENV === "production"\) notFound\(\);/, f);
    if (/^["']use server["']/.test(src.trimStart())) assert.match(src, /if \(process\.env\.NODE_ENV === "production"\) throw/, f);
  }
});

test("robots keeps every private path, token link and API out of search engines", async () => {
  const saved = process.env.NEXT_PUBLIC_ALLOW_INDEXING;
  try {
    process.env.NEXT_PUBLIC_ALLOW_INDEXING = "1";
    const robots = (await loadTs("app/robots.ts")).default();
    const disallow = robots.rules[0].disallow;
    for (const p of ["/admin", "/account", "/enroll", "/sovereign", "/p/", "/api/", "/dev/", "/auth/", "/schools/access"]) assert.ok(disallow.includes(p), p);
    delete process.env.NEXT_PUBLIC_ALLOW_INDEXING;
    assert.deepEqual((await loadTs("app/robots.ts")).default().rules, [{ userAgent: "*", disallow: "/" }], "previews are never indexed");
  } finally {
    if (saved === undefined) delete process.env.NEXT_PUBLIC_ALLOW_INDEXING;
    else process.env.NEXT_PUBLIC_ALLOW_INDEXING = saved;
  }
});

test("the removed packages and their dead components stay removed", () => {
  const pkg = JSON.parse(read("package.json"));
  for (const dep of ["@splinetool/react-spline", "ogl"]) assert.ok(!(dep in (pkg.dependencies ?? {})) && !(dep in (pkg.devDependencies ?? {})), dep);
  for (const file of ["components/ui/splite.tsx", "components/film/ParticlePortrait.tsx"]) assert.throws(() => statSync(path.join(root, file)), file);
});
