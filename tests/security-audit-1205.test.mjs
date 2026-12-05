// Security audit, 5 Dec 2026. Offline tests only (no server, no network, no database).
// 1. Every exported server action passes a guard (session / role / rate limit) before doing work, or is on an explicit
//    public allow-list. A new action without a guard fails here.
// 2. Modules that read server secrets carry `import "server-only"`, so a client import fails the build.
// 3. Production security headers are configured (CSP essentials, HSTS, nosniff, frame denial, no x-powered-by).
// 4. activateAccount refuses a non-SUPER_ADMIN before any database or secret-key call.
// 5. The applications search goes through the tested sanitiser (no PostgREST filter injection, LIKE wildcards escaped).
// 6. Turnstile can be made fail-closed (TURNSTILE_REQUIRED=1); default unchanged.
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadTs, loadTsWith, root } from "./helpers/load-ts.mjs";

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(p);
  }
  return out;
}

const GUARDS = [
  "requireStaff(", "requireAdmissions(", "requireCommandCenter(", "requirePrivilegedSession(", "requireAccount(", "auth.getUser(",
  "consumeRateLimit(", "lookupCredentialCore(", "instructorCadet(",
];
// Public by design, each reviewed in the audit: sign-out only ends the caller's own session; locking clears the caller's
// own trustee cookie; refreshSample and refreshCommandSample throw outside development and return sample data only.
const PUBLIC_OK = new Set(["app/admin/actions.ts#signOut", "app/schools/access/actions.ts#lockInstitution", "app/dev/admin-dashboard/sample-actions.ts#refreshSample", "app/dev/command-center/sample-actions.ts#refreshCommandSample"]);

function serverActions() {
  const files = [...walk(path.join(root, "app")), ...walk(path.join(root, "lib"))].filter((f) => /^\s*["']use server["']/m.test(readFileSync(f, "utf8").slice(0, 400)));
  const out = [];
  for (const file of files) {
    const src = readFileSync(file, "utf8");
    const rel = path.relative(root, file).split(path.sep).join("/");
    const parts = src.split(/^export (?:async )?function /m);
    for (const body of parts.slice(1)) out.push({ id: `${rel}#${body.split("(")[0].trim()}`, body: body.split(/^(?:export |async function |function )/m)[0] });
  }
  return out;
}

test("SA-W01 every exported server action is guarded or explicitly public", () => {
  const actions = serverActions();
  assert.ok(actions.length >= 40, `found only ${actions.length} actions; the scan is broken`);
  const unguarded = actions.filter((a) => !PUBLIC_OK.has(a.id) && !GUARDS.some((g) => a.body.includes(g))).map((a) => a.id);
  assert.deepEqual(unguarded, []);
  for (const id of PUBLIC_OK) assert.ok(actions.some((a) => a.id === id), `${id} no longer exists: remove it from the allow-list`);
});

test("SA-W01b the passport helper that guards instructor actions checks the session itself", () => {
  const src = readFileSync(path.join(root, "app/p/[token]/actions.ts"), "utf8");
  const helper = src.slice(src.indexOf("async function instructorCadet"), src.indexOf("export async function logAttendance"));
  assert.match(helper, /auth\.getUser\(\)/);
  assert.match(helper, /if \(!auth\.user\) return \{ error:/);
});

test("SA-W01c the scan itself detects an unguarded action (self-check)", () => {
  const body = 'doWork() {\n  return db.delete();\n}\n';
  assert.equal(GUARDS.some((g) => body.includes(g)), false);
});

const SECRET_READERS = [
  "lib/supabase/admin.ts", "lib/supabase/rest.ts", "lib/email/resend.ts", "lib/registration/razorpay.ts", "lib/security/trustee.ts",
  "lib/security/turnstile.ts", "lib/security/rate-limit.ts", "lib/leads/formspree.ts", "lib/monitoring/report.ts", "lib/payments/core.ts",
  "lib/stream/token.ts", "lib/passport/server.ts",
];

test("SA-W02 every module that reads a server secret is marked server-only", () => {
  for (const f of SECRET_READERS) assert.match(readFileSync(path.join(root, f), "utf8"), /^import "server-only";/m, f);
});

test("SA-W02b no other lib module reads a non-public secret without the server-only marker", () => {
  const offenders = [];
  for (const file of walk(path.join(root, "lib"))) {
    const src = readFileSync(file, "utf8");
    const reads = [...src.matchAll(/process\.env\.([A-Z0-9_]+)/g)].map((m) => m[1]).filter((k) => !k.startsWith("NEXT_PUBLIC_") && !["NODE_ENV", "VERCEL", "VERCEL_ENV", "VERCEL_URL", "VERCEL_PROJECT_PRODUCTION_URL", "STAFF_MFA_REQUIRED", "TURNSTILE_REQUIRED", "NEXT_RUNTIME", "CI"].includes(k));
    if (reads.some((k) => /SECRET|KEY|TOKEN|PASSWORD|SALT|WEBHOOK|INVITATIONS/.test(k)) && !/^import "server-only";/m.test(src)) offenders.push(path.relative(root, file));
  }
  assert.deepEqual(offenders, []);
});

test("SA-W03 production security headers are configured", async () => {
  const prev = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";
  try {
    const mod = await import(`../next.config.mjs?prod=${Date.now()}`);
    const cfg = mod.default;
    assert.equal(cfg.poweredByHeader, false);
    assert.notEqual(cfg.productionBrowserSourceMaps, true);
    const rules = await cfg.headers();
    const all = rules.find((r) => r.source === "/:path*");
    const h = Object.fromEntries(all.headers.map((x) => [x.key.toLowerCase(), x.value]));
    assert.equal(h["x-content-type-options"], "nosniff");
    assert.equal(h["x-frame-options"], "DENY");
    assert.match(h["strict-transport-security"], /max-age=\d{8,}/);
    for (const d of ["default-src 'self'", "frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'", "form-action 'self'"]) assert.ok(h["content-security-policy"].includes(d), d);
    assert.doesNotMatch(h["content-security-policy"].match(/script-src [^;]*/)[0], /'unsafe-eval'/, "no unsafe-eval in production");
    assert.ok(!Object.keys(h).some((k) => k.startsWith("access-control-")), "no CORS headers site-wide");
  } finally {
    process.env.NODE_ENV = prev;
  }
});

async function activateAs(role) {
  const calls = [];
  const supabase = { rpc: async (name) => { calls.push(name); return { error: null }; }, from: () => { calls.push("from"); return { select: () => ({ eq: () => ({ single: async () => ({ data: null }) }) }) }; } };
  const admin = { auth: { admin: { updateUserById: async () => { calls.push("updateUserById"); return { error: null }; } } } };
  globalThis.__bsahTest = { requireAdmissions: async () => ({ supabase, account: { role } }), admin };
  const actions = await loadTsWith("app/admin/applications/actions.ts", {
    "@/lib/registration/server": "tests/helpers/fake-registration-server.mjs",
    "@/lib/supabase/admin": "tests/helpers/fake-supabase-admin.mjs",
    "next/cache": "tests/helpers/fake-next-cache.mjs",
  });
  const fd = new FormData();
  fd.set("id", "11111111-1111-4111-8111-111111111111");
  fd.set("role", "INSTRUCTOR");
  return { out: await actions.activateAccount(null, fd), calls };
}

test("SA-W04 activateAccount refuses ADMISSIONS (not SUPER_ADMIN) before any database or secret-key call", async () => {
  for (const role of ["ADMISSIONS", "PARENT", undefined]) {
    const { out, calls } = await activateAs(role);
    assert.match(out.error, /super admin/i);
    assert.deepEqual(calls, [], `${role}: nothing called`);
  }
  const ok = await activateAs("SUPER_ADMIN");
  assert.ok(ok.calls.includes("application_activate_account"));
});

test("SA-W05 applications search: sanitised, LIKE-escaped, refuses raw input", async () => {
  const f = await loadTs("lib/admin/filters.ts");
  const term = f.sanitizeSearchTerm("a,b)(or=id.eq.1%_*");
  assert.ok(term && !/[,()%*=]/.test(term));
  const filter = f.applicationSearchFilter(term);
  assert.equal(filter.split(",").length, 3, "exactly the three columns: no injected condition");
  assert.ok(filter.includes("\\_"), "underscore escaped");
  assert.throws(() => f.applicationSearchFilter("x,id.eq.1"), /unsanitised/);
  assert.throws(() => f.applicationSearchFilter("x)"), /unsanitised/);
  const page = readFileSync(path.join(root, "app/admin/applications/page.tsx"), "utf8");
  assert.match(page, /sanitizeSearchTerm\(one\(sp\.q\)\)/);
  assert.match(page, /\.or\(applicationSearchFilter\(q\)\)/);
});

test("SA-W06 Turnstile: missing secret skips by default, refuses when TURNSTILE_REQUIRED=1", async () => {
  const prev = { s: process.env.TURNSTILE_SECRET_KEY, r: process.env.TURNSTILE_REQUIRED };
  delete process.env.TURNSTILE_SECRET_KEY;
  try {
    const t = await loadTs("lib/security/turnstile.ts");
    delete process.env.TURNSTILE_REQUIRED;
    assert.deepEqual(await t.verifyTurnstile("tok"), { ok: true, skipped: true });
    process.env.TURNSTILE_REQUIRED = "1";
    assert.deepEqual(await t.verifyTurnstile("tok"), { ok: false, skipped: false });
  } finally {
    if (prev.s === undefined) delete process.env.TURNSTILE_SECRET_KEY; else process.env.TURNSTILE_SECRET_KEY = prev.s;
    if (prev.r === undefined) delete process.env.TURNSTILE_REQUIRED; else process.env.TURNSTILE_REQUIRED = prev.r;
  }
});
