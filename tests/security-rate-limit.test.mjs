// Rate limiting and the server's database key (security audit, 5 Dec 2026). Loopback receivers only; synthetic keys.
// Proves: the shared limiter and the lead intake use the secret key when it is set (so migration 20261205002300 can take the
// functions away from visitors); sign-in kinds fail closed when the shared limiter is down; a configuration answer never
// locks people out; every kind has a sane limit and the in-process layer enforces it.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { loadTs, loopback } from "./helpers/load-ts.mjs";

const KEYS = ["SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "SUPABASE_SECRET_KEY",
  "LEAD_WEBHOOK_URL", "FORMSPREE_ENDPOINT", "RESEND_API_KEY", "LEAD_NOTIFY_EMAIL", "TURNSTILE_SECRET_KEY", "RATE_LIMIT_SALT", "TRUSTEE_SESSION_SECRET"];
const saved = {};
let errors;
beforeEach(() => {
  for (const k of KEYS) { saved[k] = process.env[k]; delete process.env[k]; }
  errors = console.error;
  console.error = () => {};
});
afterEach(() => {
  for (const k of KEYS) { if (saved[k] === undefined) delete process.env[k]; else process.env[k] = saved[k]; }
  console.error = errors;
});

test("limiter: every kind has a positive limit and window, and the in-process layer refuses the hit after the limit", async () => {
  const rl = await loadTs("lib/security/rate-limit.ts");
  for (const [kind, rule] of Object.entries(rl.RATE_RULES)) {
    assert.ok(Number.isInteger(rule.limit) && rule.limit >= 1 && rule.limit <= 60, kind);
    assert.ok(rule.windowSeconds >= 300, kind);
    const bucket = rl.bucketFor(kind, `client-${kind}`);
    assert.match(bucket, /^[a-z]{2,16}:[a-f0-9]{40}$/, "bucket matches the database's accepted format");
    const now = 1_800_000_000_000;
    for (let i = 0; i < rule.limit; i++) assert.equal(rl.consumeMemory(bucket, rule, now), true, `${kind} hit ${i + 1}`);
    assert.equal(rl.consumeMemory(bucket, rule, now), false, `${kind} over the limit`);
    assert.equal(rl.consumeMemory(bucket, rule, now + rule.windowSeconds * 1000), true, `${kind} next window`);
  }
  assert.ok(rl.RATE_RULES.login.limit <= 10 && rl.RATE_RULES.smssend.limit <= 5 && rl.RATE_RULES.signup.limit <= 5, "credential kinds stay tight");
});

test("limiter: the shared database limiter is called with the secret key when it is set, the public key otherwise", async () => {
  const db = await loopback(() => ({ reply: true }));
  try {
    process.env.SUPABASE_URL = db.url;
    process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
    let rl = await loadTs("lib/security/rate-limit.ts");
    assert.deepEqual(await rl.consumeRateLimit("lead", "a"), { allowed: true, layer: "database" });
    assert.equal(db.requests.at(-1).headers.apikey, "sb_publishable_test");
    process.env.SUPABASE_SECRET_KEY = "sb_secret_test";
    rl = await loadTs("lib/security/rate-limit.ts");
    assert.deepEqual(await rl.consumeRateLimit("lead", "b"), { allowed: true, layer: "database" });
    assert.equal(db.requests.at(-1).headers.apikey, "sb_secret_test");
    assert.equal(db.requests.at(-1).headers.authorization, undefined, "new-format keys travel only in apikey");
  } finally {
    await db.close();
  }
});

test("limiter: sign-in kinds are refused while the shared limiter is down; other kinds keep the in-process limit", async () => {
  const rl = await loadTs("lib/security/rate-limit.ts");
  const down = { url: "http://127.0.0.1:9", key: "x" };
  for (const kind of rl.AUTH_KINDS) assert.deepEqual(await rl.consumeRateLimit(kind, `down-${kind}`, down), { allowed: false, layer: "unavailable" }, kind);
  for (const kind of ["lead", "vote", "verify", "document", "application", "trustee"]) {
    assert.deepEqual(await rl.consumeRateLimit(kind, `down-${kind}`, down), { allowed: true, layer: "memory" }, kind);
  }
  const broken = await loopback(() => ({ status: 503, reply: { message: "unavailable" } }));
  try {
    assert.deepEqual(await rl.consumeRateLimit("login", "c", { url: broken.url, key: "x" }), { allowed: false, layer: "unavailable" });
    assert.deepEqual(await rl.consumeRateLimit("lead", "c", { url: broken.url, key: "x" }), { allowed: true, layer: "memory" });
  } finally {
    await broken.close();
  }
  const odd = await loopback(() => ({ reply: { unexpected: true } }));
  try {
    assert.deepEqual(await rl.consumeRateLimit("smscheck", "d", { url: odd.url, key: "x" }), { allowed: false, layer: "unavailable" }, "an unexpected answer is not a yes");
  } finally {
    await odd.close();
  }
});

test("limiter: a configuration answer (401/403/404) is logged and never locks anyone out", async () => {
  const rl = await loadTs("lib/security/rate-limit.ts");
  for (const status of [401, 403, 404]) {
    const db = await loopback(() => ({ status, reply: { code: "42501" } }));
    try {
      assert.deepEqual(await rl.consumeRateLimit("login", `cfg-${status}`, { url: db.url, key: "x" }), { allowed: true, layer: "memory" }, String(status));
    } finally {
      await db.close();
    }
  }
});

test("limiter: with no database configured (local development) only the in-process limit applies", async () => {
  const rl = await loadTs("lib/security/rate-limit.ts");
  assert.deepEqual(await rl.consumeRateLimit("login", "local"), { allowed: true, layer: "memory" });
});

test("lead intake: submit_lead_v2 is called with the secret key when it is set", async () => {
  const db = await loopback((req) => (req.url.endsWith("/consume_rate_limit") ? { reply: true } : { reply: { status: "stored" } }));
  try {
    process.env.SUPABASE_URL = db.url;
    process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
    process.env.SUPABASE_SECRET_KEY = "sb_secret_test";
    const { submitLead } = await loadTs("app/actions.ts");
    const data = new FormData();
    for (const [k, v] of Object.entries({ gate: "mou", consent: "yes", idem: "testkey_sec000000001", name: "BSAH Synthetic QA", email: "qa@example.test", phone: "+919999999999", organisation: "Synthetic QA Institution", message: "Synthetic enquiry." })) data.set(k, v);
    const r = await submitLead(null, data);
    assert.equal(r.ok, true, JSON.stringify(r));
    const intake = db.requests.find((x) => x.url.endsWith("/submit_lead_v2"));
    assert.ok(intake, "intake called");
    assert.equal(intake.headers.apikey, "sb_secret_test");
    assert.ok(db.requests.filter((x) => x.url.endsWith("/consume_rate_limit")).every((x) => x.headers.apikey === "sb_secret_test"));
  } finally {
    await db.close();
  }
});

test("migration 20261205002300 takes both functions from visitors and gives them to the server only", async () => {
  const { readFileSync } = await import("node:fs");
  const { root } = await import("./helpers/load-ts.mjs");
  const sql = readFileSync(`${root}/supabase/live/migrations/20261205002300_rpc_execute_revoke.sql`, "utf8");
  assert.match(sql, /revoke (all|execute) on function public\.consume_rate_limit\(text, integer, integer\) from public, anon, authenticated/i);
  assert.match(sql, /grant execute on function public\.consume_rate_limit\(text, integer, integer\) to service_role/i);
  assert.match(sql, /submit_lead_v2/);
  assert.match(sql, /APPLIED to the live project on 5 Dec 2026/);
});
