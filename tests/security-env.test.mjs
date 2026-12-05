// Secrets and configuration (security audit, 5 Dec 2026): lib/env.ts checks, where secrets may be sent, and which modules
// may read them. Synthetic values only; nothing here reads the real environment.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (rel) => readFileSync(path.join(root, rel), "utf8");
function walk(dir, out = []) {
  for (const name of readdirSync(path.join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(path.join(root, rel)).isDirectory()) walk(rel, out);
    else if (/\.(ts|tsx|mjs|js)$/.test(name)) out.push(rel);
  }
  return out;
}
const jwt = (claims) => `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.sig`;
const names = (issues) => issues.map((i) => `${i.level}:${i.name}`).sort();
const clean = {
  NODE_ENV: "production",
  SUPABASE_URL: "https://project.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test",
  SUPABASE_SECRET_KEY: "sb_secret_test",
  NEXT_PUBLIC_SITE_URL: "https://blackstallion.academy",
  TURNSTILE_SECRET_KEY: "x",
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: "y",
};

test("env: a clean production configuration has no issues", async () => {
  const { checkEnv } = await loadTs("lib/env.ts");
  assert.deepEqual(checkEnv(clean), []);
});

test("env: secrets in public variables, swapped Supabase keys and weak secrets are flagged by name", async () => {
  const { checkEnv } = await loadTs("lib/env.ts");
  const issues = checkEnv({
    ...clean,
    NEXT_PUBLIC_SUPABASE_SECRET_KEY: "anything",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: jwt({ role: "service_role" }),
    SUPABASE_PUBLISHABLE_KEY: "sb_secret_swapped",
    SUPABASE_SECRET_KEY: jwt({ role: "anon" }),
    TRUSTEE_SESSION_SECRET: "tooShortValue1",
    RAZORPAY_WEBHOOK_SECRET: "tooShortValue2",
    STAFF_MFA_REQUIRED: "0",
  });
  assert.deepEqual(names(issues), [
    "error:NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "error:NEXT_PUBLIC_SUPABASE_SECRET_KEY",
    "error:RAZORPAY_WEBHOOK_SECRET",
    "error:STAFF_MFA_REQUIRED",
    "error:SUPABASE_PUBLISHABLE_KEY",
    "error:SUPABASE_SECRET_KEY",
    "error:TRUSTEE_SESSION_SECRET",
    "warn:RAZORPAY_*",
  ]);
  for (const issue of issues) assert.doesNotMatch(JSON.stringify(issue), /sb_secret_swapped|tooShortValue|eyJ|anything/, "an issue never repeats a value");
});

test("env: insecure or foreign service addresses are flagged; loopback http never leaves the machine, API keys go there only in tests", async () => {
  const { checkEnv } = await loadTs("lib/env.ts");
  const bad = { SUPABASE_URL: "http://project.supabase.co", LEAD_WEBHOOK_URL: "http://hooks.example.com/x", STREAM_BASE_URL: "http://cam.example.com",
    RESEND_API_URL: "https://evil.example.com/emails", RAZORPAY_API_URL: "http://api.razorpay.com/v1/orders", FORMSPREE_ENDPOINT: "https://example.com/f/abc",
    NEXT_PUBLIC_SITE_URL: "https://user:pass@blackstallion.academy" };
  assert.deepEqual(names(checkEnv({ ...clean, ...bad })), ["error:FORMSPREE_ENDPOINT", "error:LEAD_WEBHOOK_URL", "error:NEXT_PUBLIC_SITE_URL", "error:RAZORPAY_API_URL", "error:RESEND_API_URL", "error:STREAM_BASE_URL", "error:SUPABASE_URL"]);
  const loop = { LEAD_WEBHOOK_URL: "http://127.0.0.1:4000/hook", RESEND_API_URL: "http://127.0.0.1:4001/emails" };
  assert.deepEqual(checkEnv({ ...clean, NODE_ENV: "test", ...loop }), []);
  assert.deepEqual(names(checkEnv({ ...clean, ...loop })), ["error:RESEND_API_URL", "warn:LEAD_WEBHOOK_URL"], "production: the API key never goes to loopback; a loopback hook is only warned about");
});

test("env: production without the server key, the human check or with half the payment keys is warned about", async () => {
  const { checkEnv } = await loadTs("lib/env.ts");
  const { SUPABASE_SECRET_KEY, TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY, ...rest } = clean;
  assert.ok(SUPABASE_SECRET_KEY && TURNSTILE_SECRET_KEY && NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  assert.deepEqual(names(checkEnv({ ...rest, RAZORPAY_KEY_ID: "rzp_test_x" })), ["warn:RAZORPAY_*", "warn:SUPABASE_SECRET_KEY", "warn:TURNSTILE_SECRET_KEY"]);
});

test("outboundUrl: an API key is only sent over https to the provider's own host", async () => {
  const { outboundUrl, RESEND_HOSTS } = await loadTs("lib/env.ts");
  const official = "https://api.resend.com/emails";
  const prod = { NODE_ENV: "production" };
  const dev = { NODE_ENV: "test" };
  const errors = console.error;
  console.error = () => {};
  try {
    assert.equal(outboundUrl("X", undefined, official, RESEND_HOSTS, prod), official);
    assert.equal(outboundUrl("X", "https://api.resend.com/emails", official, RESEND_HOSTS, prod), official);
    assert.equal(outboundUrl("X", "https://evil.example.com/emails", official, RESEND_HOSTS, prod), official, "foreign host ignored");
    assert.equal(outboundUrl("X", "http://api.resend.com/emails", official, RESEND_HOSTS, prod), official, "plain http ignored");
    assert.equal(outboundUrl("X", "https://api.resend.com.evil.example/emails", official, RESEND_HOSTS, prod), official, "look-alike host ignored");
    assert.equal(outboundUrl("X", "not a url", official, RESEND_HOSTS, prod), official);
    assert.equal(outboundUrl("X", "http://127.0.0.1:4001/emails", official, RESEND_HOSTS, prod), official, "loopback refused in production");
    assert.equal(outboundUrl("X", "http://127.0.0.1:4001/emails", official, RESEND_HOSTS, dev), "http://127.0.0.1:4001/emails", "loopback allowed in tests");
  } finally {
    console.error = errors;
  }
});

test("webhookUrl: https (or a loopback receiver), never plain http off the machine, never credentials in the address", async () => {
  const { webhookUrl } = await loadTs("lib/env.ts");
  const errors = console.error;
  console.error = () => {};
  try {
    assert.equal(webhookUrl("H", undefined), null);
    assert.equal(webhookUrl("H", "https://hooks.example.com/lead"), "https://hooks.example.com/lead");
    assert.equal(webhookUrl("H", "http://hooks.example.com/lead"), null);
    assert.equal(webhookUrl("H", "https://user:pw@hooks.example.com/lead"), null);
    assert.equal(webhookUrl("H", "javascript:alert(1)"), null);
    assert.equal(webhookUrl("H", "http://127.0.0.1:9/x"), "http://127.0.0.1:9/x", "loopback receiver (the browser smoke test runs a production build)");
    assert.equal(webhookUrl("H", "http://[::1]:9/x"), "http://[::1]:9/x");
    assert.equal(webhookUrl("H", "http://127.0.0.1.evil.example/x"), null, "a look-alike host is not loopback");
  } finally {
    console.error = errors;
  }
});

test("the Resend and Razorpay clients, the lead and vote webhooks and the camera address use these checks", () => {
  assert.match(read("lib/email/resend.ts"), /outboundUrl\("RESEND_API_URL", process\.env\.RESEND_API_URL, "https:\/\/api\.resend\.com\/emails", RESEND_HOSTS\)/);
  assert.match(read("lib/registration/razorpay.ts"), /outboundUrl\("RAZORPAY_API_URL", process\.env\.RAZORPAY_API_URL, "https:\/\/api\.razorpay\.com\/v1\/orders", RAZORPAY_HOSTS\)/);
  for (const file of ["app/actions.ts", "app/vote/actions.ts"]) assert.match(read(file), /const hook = webhookUrl\("LEAD_WEBHOOK_URL", process\.env\.LEAD_WEBHOOK_URL\)/, file);
  assert.match(read("app/api/stream-token/route.ts"), /webhookUrl\("STREAM_BASE_URL", process\.env\.STREAM_BASE_URL\)/);
  assert.match(read("instrumentation.ts"), /reportEnvAtStartup\(\)/);
});

const SECRET_NAMES = ["SUPABASE_SECRET_KEY", "RESEND_API_KEY", "RAZORPAY_KEY_SECRET", "RAZORPAY_WEBHOOK_SECRET", "TURNSTILE_SECRET_KEY", "TRUSTEE_SESSION_SECRET", "TRUSTEE_INVITATIONS_JSON", "STREAM_JWT_PRIVATE_KEY", "LEAD_WEBHOOK_SECRET", "RATE_LIMIT_SALT"];
// Modules that read a secret but cannot carry the server-only marker, with the reason. Everything else must carry it,
// be a "use server" module or a route handler (never sent to the browser), or be outside the app bundle.
const NO_MARKER = {
  "lib/supabase/rest.ts": "imported by proxy.ts",
  "lib/email/resend.ts": "imported by instrumentation.ts (lib/monitoring/report.ts)",
  "lib/monitoring/report.ts": "imported by instrumentation.ts",
  "lib/security/rate-limit.ts": "only imported by server modules; reads the secret to derive a hash salt",
  "lib/env.ts": "imported by instrumentation.ts; reports names, never values",
};

test("every app module that reads a server secret is server-only (or a server action, route handler or listed exception)", () => {
  const files = [...walk("app"), ...walk("lib"), ...walk("components")].filter((f) => /\.(ts|tsx)$/.test(f));
  const offenders = [];
  for (const file of files) {
    const src = read(file);
    if (!SECRET_NAMES.some((name) => src.includes(`process.env.${name}`))) continue;
    if (/^import "server-only";/m.test(src) || /^["']use server["']/.test(src.trimStart()) || /\/route\.ts$/.test(file) || NO_MARKER[file]) continue;
    offenders.push(file);
  }
  assert.deepEqual(offenders, []);
});

test("no client component reads a server secret, and no public variable has a secret's name", () => {
  const files = [...walk("app"), ...walk("lib"), ...walk("components")].filter((f) => /\.(ts|tsx)$/.test(f));
  for (const file of files) {
    const src = read(file);
    if (/^["']use client["']/.test(src.trimStart())) {
      for (const name of SECRET_NAMES) assert.ok(!src.includes(name), `${file} mentions ${name}`);
    }
    for (const m of src.matchAll(/process\.env\.(NEXT_PUBLIC_\w+)/g)) assert.doesNotMatch(m[1], /SECRET|SERVICE_ROLE|PRIVATE|PASSWORD/, `${file}: ${m[1]}`);
  }
});

test(".env files are ignored by git and only the example is tracked", () => {
  const ignore = read(".gitignore");
  assert.match(ignore, /^\.env\*$/m, "every .env file is ignored");
  assert.match(ignore, /^!\.env\.example$/m, "except the example");
  const example = (() => { try { return read(".env.example"); } catch { return ""; } })();
  for (const line of example.split("\n")) {
    const m = line.match(/^(\w+)=(.*)$/);
    if (!m || !SECRET_NAMES.includes(m[1])) continue;
    assert.ok(m[2].trim() === "" || m[2].trim() === "[]" || /^(<.*>|your-|replace|x+$|changeme)/i.test(m[2].trim()), `.env.example holds a value for ${m[1]}`);
  }
});
