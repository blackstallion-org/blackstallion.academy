// Authorisation coverage (security audit, 5 Dec 2026). Every way into the server from a browser is listed here with the
// check that must stand at its door: each "use server" export (callable by POST from anywhere once it exists, even if no
// page shows it) and each route handler, plus every private page. The test fails when
//   - a new export, handler or private page appears that this inventory does not name (decide its guard, then add it here),
//   - a listed guard is missing, or an identity guard comes after the first database, storage or network call,
//   - a public entry point loses its rate limit or human check.
// Static and deliberately strict: it reads source text, so a rename shows up as a failure to review, never as a silent pass.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { root } from "./helpers/load-ts.mjs";

const read = (rel) => readFileSync(path.join(root, rel), "utf8");
function walk(dir, out = []) {
  for (const name of readdirSync(path.join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(path.join(root, rel)).isDirectory()) walk(rel, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(rel);
  }
  return out;
}

/** Exported functions of a module with their bodies (brace-matched; strings and comments are rare enough here to ignore). */
function exportsOf(src) {
  const found = [];
  const re = /^export (?:async )?function (\w+)\s*\(/gm;
  let m;
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length;
    for (let depth = 1; depth && i < src.length; i++) depth += src[i] === "(" ? 1 : src[i] === ")" ? -1 : 0;
    // the body opens with "{" at the end of the signature line (a return type such as Promise<{ ok: boolean }> stays on that line)
    const open = src.indexOf("{\n", i - 1);
    let j = open + 1;
    for (let depth = 1; depth && j < src.length; j++) depth += src[j] === "{" ? 1 : src[j] === "}" ? -1 : 0;
    found.push({ name: m[1], body: src.slice(open + 1, j - 1) });
  }
  return found;
}

const IDENTITY = /\b(requireStaff|requireAdmissions|requireCommandCenter|requireAccount|requireMember|requirePrivilegedSession|instructorCadet|cameraForViewer|readTrusteeSession)\(|\.auth\.getUser\(\)/;
const DATA = /\.from\(|\.rpc\(|\.storage\b|createSupabaseAdminClient\(|\bfetch\(/;
const rl = (kind) => new RegExp(`consumeRateLimit\\("${kind}"`);

// Each entry: `identity` (an identity check before any data access), `must` (patterns that must appear), and for public
// entries a `why`. Keys are "<file>#<export>".
const POLICY = {
  // public forms: rate limit and a human check
  "app/actions.ts#submitLead": { why: "public enquiry form", must: [rl("lead"), /verifyTurnstile\(/] },
  "app/vote/actions.ts#submitVote": { why: "public student vote", must: [rl("vote"), /verifyTurnstile\(/] },
  "app/verify/actions.ts#lookupCredential": { why: "public credential check; the limit is in lib/verify/lookup.ts", must: [/lookupCredentialCore\(/] },
  // sign-in, sign-up and recovery: rate limited before Supabase Auth is asked anything
  "app/auth/actions.ts#signInWithGoogle": { why: "starts an OAuth sign-in", must: [rl("login")] },
  "app/auth/actions.ts#sendPhoneCode": { why: "texts a one-time code", must: [rl("smssend"), rl("smsphone")] },
  "app/auth/actions.ts#verifyPhoneCode": { why: "checks a one-time code", must: [rl("smscheck")] },
  "app/auth/actions.ts#resendConfirmation": { why: "re-sends a sign-up e-mail", must: [rl("signup")] },
  "app/admin/actions.ts#signIn": { why: "staff password sign-in", must: [rl("login")] },
  "app/admin/actions.ts#requestPasswordReset": { why: "sends a reset e-mail", must: [rl("login")] },
  "app/admin/actions.ts#signOut": { why: "ends the caller's own session only", must: [/auth\.signOut\(\)/] },
  "app/account/actions.ts#createAccount": { why: "public sign-up", must: [rl("signup")] },
  "app/schools/access/actions.ts#unlockInstitution": { why: "board access code", must: [rl("trustee")] },
  "app/schools/access/actions.ts#lockInstitution": { why: "clears the caller's own cookie", must: [/maxAge: 0/] },
  // signed-in people
  "app/admin/actions.ts#updatePassword": { identity: true, must: [rl("login")] },
  "app/account/actions.ts#updateMemberProfile": { identity: true },
  "app/motion-lab/actions.ts#prepareMotionSave": { identity: true, must: [rl("document")] },
  "app/motion-lab/actions.ts#finishMotionSave": { identity: true },
  "app/p/[token]/actions.ts#claimPassport": { identity: true, must: [rl("verify")] },
  "app/p/[token]/actions.ts#logAttendance": { identity: true },
  "app/p/[token]/actions.ts#prepareClip": { identity: true },
  "app/p/[token]/actions.ts#finishClip": { identity: true },
  "app/schools/mou/actions.ts#downloadMouPdf": { identity: true, must: [rl("document")] },
  "app/enroll/actions.ts#addChild": { identity: true, must: [/requireAccount\(/] },
  "app/enroll/actions.ts#saveApplication": { identity: true, must: [/requireAccount\(/] },
  "app/enroll/actions.ts#uploadDocument": { identity: true, must: [/requireAccount\(/] },
  "app/enroll/actions.ts#removeDocument": { identity: true, must: [/requireAccount\(/] },
  "app/enroll/actions.ts#submitApplication": { identity: true, must: [/requireAccount\(/] },
  "app/enroll/actions.ts#withdrawApplication": { identity: true, must: [/requireAccount\(/] },
  "app/enroll/actions.ts#startPayment": { identity: true, must: [/requireAccount\(/] },
  // staff
  "app/admin/actions.ts#setLeadStatus": { identity: true, must: [/requireStaff\(/] },
  "app/admin/actions.ts#assignLeadToMe": { identity: true, must: [/requireStaff\(/] },
  "app/admin/actions.ts#uploadMedia": { identity: true, must: [/requireStaff\(/] },
  "app/admin/actions.ts#deleteMedia": { identity: true, must: [/requireStaff\(/] },
  "app/admin/library-actions.ts#prepareLibraryUpload": { identity: true, must: [/requireStaff\(/] },
  "app/admin/library-actions.ts#recordLibraryUpload": { identity: true, must: [/requireStaff\(/] },
  "app/admin/library-actions.ts#deleteLibraryItem": { identity: true, must: [/requireStaff\(/] },
  "app/admin/overview-actions.ts#refreshOverview": { identity: true, must: [/requireStaff\(/] },
  "app/admin/command/actions.ts#refreshCommandCenter": { identity: true, must: [/requireCommandCenter\(/] },
  "app/admin/accounts/actions.ts#reviewMemberAccount": { identity: true, must: [/requireStaff\(/] },
  "app/admin/applications/actions.ts#reviewApplication": { identity: true, must: [/requireAdmissions\(/] },
  "app/admin/applications/actions.ts#enrolApplication": { identity: true, must: [/requireAdmissions\(/] },
  "app/admin/applications/actions.ts#activateAccount": { identity: true, must: [/requireAdmissions\(/] },
  "app/admin/mfa/actions.ts#startEnrolment": { identity: true, must: [/requirePrivilegedSession\(/] },
  "app/admin/mfa/actions.ts#verifyCode": { identity: true, must: [/requirePrivilegedSession\(/, rl("login")] },
  // development preview only
  "app/dev/admin-dashboard/sample-actions.ts#refreshSample": { why: "SAMPLE data, refused in production", must: [/^\s*if \(process\.env\.NODE_ENV === "production"\) throw/] },
  "app/dev/command-center/sample-actions.ts#refreshCommandSample": { why: "SAMPLE data, refused in production", must: [/^\s*if \(process\.env\.NODE_ENV === "production"\) throw/] },
  // route handlers
  "app/auth/confirm/route.ts#GET": { why: "e-mail link landing", must: [/safeNext\(/] },
  "app/api/health/route.ts#GET": { why: "uptime probe; the deep check is cached (lib/monitoring/health.ts)", must: [/checkHealth\(/] },
  "app/api/stream-jwks/route.ts#GET": { why: "publishes the public verification key only", must: [/streamKey\(\)/] },
  "app/api/stream-token/route.ts#GET": { identity: true, must: [/cameraForViewer\(/] },
  "app/api/payments/razorpay/route.ts#POST": { why: "payment webhook", must: [/verifyWebhookSignature\(/] },
};

function inventory() {
  const files = [...walk("app"), ...walk("lib"), ...walk("components")];
  const entries = new Map();
  for (const file of files) {
    const src = read(file);
    const isAction = /^["']use server["'];?/.test(src.trimStart());
    const isRoute = file.startsWith("app/") && /\/route\.ts$/.test(file);
    if (!isAction && !isRoute) continue;
    for (const fn of exportsOf(src)) if (isAction || /^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/.test(fn.name)) entries.set(`${file}#${fn.name}`, fn.body);
  }
  return entries;
}

test("every server action and route handler is in the authorisation inventory, and nothing listed is gone", () => {
  const found = [...inventory().keys()].sort();
  const listed = Object.keys(POLICY).sort();
  assert.deepEqual(found.filter((k) => !listed.includes(k)), [], "new entry points: decide their guard and list them in POLICY");
  assert.deepEqual(listed.filter((k) => !found.includes(k)), [], "listed entry points no longer exist: update POLICY");
});

test("each entry point carries its guard, and identity checks come before any data access", () => {
  const entries = inventory();
  for (const [key, rule] of Object.entries(POLICY)) {
    const body = entries.get(key);
    if (body === undefined) continue; // reported by the inventory test
    for (const pattern of rule.must ?? []) assert.match(body, new RegExp(pattern.source, "m"), `${key}: missing ${pattern}`);
    if (rule.identity) {
      const guard = body.search(IDENTITY);
      assert.ok(guard >= 0, `${key}: no identity check`);
      const data = body.search(DATA);
      // `.auth.getUser()` is itself a call on the client; any data access must come at or after the guard
      assert.ok(data === -1 || data >= guard, `${key}: data is touched before the identity check`);
    } else {
      assert.ok(rule.why, `${key}: a public entry point must say why it is public`);
    }
  }
});

test("the public credential lookup is rate limited in its core", () => {
  assert.match(read("lib/verify/lookup.ts"), rl("verify"));
});

test("the payment webhook verifies the signature before it changes anything", () => {
  const body = inventory().get("app/api/payments/razorpay/route.ts#POST");
  const verify = body.search(/verifyWebhookSignature\(/);
  const change = body.search(/ingest_payment_event|\.rpc\(|createSupabaseAdminClient\(/);
  assert.ok(verify >= 0 && change > verify, "signature check must precede the database call");
});

test("every private page checks the session on the server, not only in the proxy", () => {
  const pages = [...walk("app/admin"), ...walk("app/account"), ...walk("app/enroll")].filter((f) => f.endsWith("/page.tsx"));
  const open = new Set(["app/admin/login/page.tsx"]); // the sign-in form itself
  assert.ok(pages.length >= 15, "pages found");
  for (const page of pages) {
    if (open.has(page)) continue;
    assert.match(read(page), /\b(requireStaff|requireAdmissions|requireCommandCenter|requireAccount|requireMember|requirePrivilegedSession)\(|\.auth\.getUser\(\)/, `${page}: no server-side session check`);
  }
});

test("the proxy covers every private route family and treats only sign-in and reset as public", () => {
  const proxy = read("proxy.ts");
  for (const route of ["/admin/:path*", "/account/:path*", "/enroll/:path*", "/sovereign/:path*"]) assert.ok(proxy.includes(`"${route}"`), route);
  assert.match(proxy, /PUBLIC_ADMIN_PATHS = \["\/admin\/login", "\/admin\/reset"\]/);
});

test("the staff role checks in the database also require the second factor once one is enrolled", () => {
  const sql = read("supabase/live/migrations/20261205002200_security_hardening.sql");
  for (const fn of ["is_website_staff", "is_admissions", "is_super_admin"]) {
    assert.match(sql, new RegExp(`function app_private\\.${fn}\\(\\)[\\s\\S]*?and app_private\\.mfa_satisfied\\(\\)`), fn);
  }
  assert.match(sql, /auth\.jwt\(\) ->> 'aal', ''\) = 'aal2'/);
});
