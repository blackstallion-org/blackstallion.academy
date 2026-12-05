#!/usr/bin/env node
// Read-only probe of a deployed site and its Supabase project, as an anonymous visitor (security audit, 5 Dec 2026).
// Every request is a GET (or a storage list), so nothing is written: PostgREST runs GET requests, including GET /rpc/<fn>,
// in a read-only transaction. Prints status codes, row counts and PASS/FAIL lines only, never row contents or keys.
// Keep its output out of the public repository; it describes the live system.
//
//   BSAH_PROBE_SITE=https://<site> BSAH_PROBE_SUPABASE_URL=https://<ref>.supabase.co BSAH_PROBE_PUBLISHABLE_KEY=<public key> \
//     node scripts/security-live-probe.mjs
// The publishable key is the public one the site already sends to browsers' server code; never pass the secret key.
const SITE = (process.env.BSAH_PROBE_SITE ?? "").replace(/\/+$/, "");
const SB = (process.env.BSAH_PROBE_SUPABASE_URL ?? "").replace(/\/+$/, "");
const KEY = process.env.BSAH_PROBE_PUBLISHABLE_KEY ?? "";
if (!SITE || !/^https:\/\//.test(SITE)) {
  console.error("set BSAH_PROBE_SITE to the https address of the deployment");
  process.exit(2);
}
if (KEY.startsWith("sb_secret_")) {
  console.error("refusing: that is the secret key; the probe runs as a visitor with the publishable key");
  process.exit(2);
}

let pass = 0;
let fail = 0;
let info = 0;
let blocked = 0;
const out = (ok, line) => {
  if (ok === null) { info++; console.log(`INFO  ${line}`); return; }
  ok ? pass++ : fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${line}`);
};
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const get = (url, headers = {}) => fetch(url, { headers, redirect: "manual", signal: AbortSignal.timeout(15000) });
/** A request to the site, paced; a firewall challenge (Vercel bot protection) is reported as BLOCKED, not as a result. */
async function site(p, headers = {}) {
  await pause(700);
  const res = await get(`${SITE}${p}`, { "user-agent": "bsah-security-probe/1.0 (read-only)", ...headers });
  if (res.headers.get("x-vercel-mitigated")) {
    blocked++;
    console.log(`BLOCKED  ${p}: the platform firewall challenged this client (${res.status} ${res.headers.get("x-vercel-mitigated")}); not a result`);
    return null;
  }
  return res;
}

// ---- 1. the site's own headers
const home = await site("/", { origin: "https://probe.invalid" });
if (home) {
  const res = home;
  const h = (k) => res.headers.get(k) ?? "";
  out(res.status === 200, `site / answers ${res.status}`);
  out(/max-age=\d{8,}/.test(h("strict-transport-security")), "HSTS present (a year or more)");
  out(/frame-ancestors 'none'/.test(h("content-security-policy")) && /object-src 'none'/.test(h("content-security-policy")), "CSP blocks framing and plugins");
  out(!/'unsafe-eval'/.test(h("content-security-policy")), "CSP has no unsafe-eval");
  if (/spline|unpkg/i.test(h("content-security-policy"))) out(null, "CSP still names Spline/unpkg: this deployment predates the security branch");
  else out(true, "CSP no longer names Spline or unpkg");
  out(h("x-frame-options") === "DENY", "X-Frame-Options DENY");
  out(h("x-content-type-options") === "nosniff", "nosniff");
  out(!h("x-powered-by"), "no X-Powered-By");
  const acao = h("access-control-allow-origin");
  out(acao !== "https://probe.invalid" && !(acao === "*" && h("access-control-allow-credentials") === "true"), `CORS does not trust a foreign origin with credentials (allow-origin=${acao || "none"})`);
}

// ---- 2. files and routes that must not be served
for (const p of ["/.env", "/.env.local", "/.env.production", "/.git/config", "/.git/HEAD", "/.vercel/project.json", "/next.config.mjs",
  "/package.json", "/supabase/config.toml", "/docs/BLUEPRINT.md", "/PRODUCTION_READINESS.md", "/backup.sql", "/.DS_Store", "/dev/rigs",
  "/dev/admin-dashboard", "/_next/static/../../.env"]) {
  const res = await site(p);
  if (!res) continue;
  out(res.status === 404 || (res.status >= 300 && res.status < 400 && !/\.env|\.git/.test(res.headers.get("location") ?? "")), `${p} not served (${res.status})`);
}

// ---- 3. private pages send a signed-out visitor to sign in, and are never cached publicly
for (const p of ["/admin", "/admin/enquiries", "/admin/applications", "/admin/audit", "/account", "/enroll", "/enroll/status"]) {
  const res = await site(p);
  if (!res) continue;
  const loc = res.headers.get("location") ?? "";
  out(res.status >= 300 && res.status < 400 && /\/admin\/login/.test(loc), `${p} redirects to sign-in (${res.status})`);
}
{
  const res = await site("/api/stream-token", { origin: "https://probe.invalid" });
  if (res) {
    out([401, 503].includes(res.status), `/api/stream-token refuses a visitor (${res.status})`);
    out(res.headers.get("access-control-allow-origin") === null, "/api/stream-token sends no CORS header");
  }
  const health = await site("/api/health?deep=1");
  if (health) {
    const body = await health.json().catch(() => ({}));
    out(health.status === 200 && Object.keys(body).length > 0 && Object.keys(body).every((k) => ["ok", "service", "time", "region", "db", "dbMs"].includes(k)), "health check answers and says nothing more than its status");
  }
}

if (!SB || !KEY) {
  out(null, "database checks skipped (BSAH_PROBE_SUPABASE_URL / BSAH_PROBE_PUBLISHABLE_KEY not set)");
} else {
  const hdr = { apikey: KEY, ...(KEY.startsWith("eyJ") ? { authorization: `Bearer ${KEY}` } : {}) };
  // ---- 4. tables: a visitor reads nothing private
  const PRIVATE = ["users", "cadets", "onboarding_leads", "applications", "application_documents", "guardian_children", "payment_records", "payment_events",
    "mou_requests", "executive_appointments", "qr_lead_captures", "audit_events", "achievements", "session_skills", "training_sessions", "member_accounts",
    "motion_sessions", "consent_records", "staff_attendance", "passport_tokens", "school_votes", "media_library", "rate_limits"];
  for (const table of PRIVATE) {
    const res = await get(`${SB}/rest/v1/${table}?select=*&limit=1`, hdr);
    const body = await res.json().catch(() => null);
    const rows = Array.isArray(body) ? body.length : null;
    out(rows === 0 || [401, 403, 404].includes(res.status) || (res.status === 400 && body?.code === "42P01"), `table ${table}: visitor gets ${rows === null ? `HTTP ${res.status}${body?.code ? ` ${body.code}` : ""}` : `${rows} row(s)`}`);
  }
  // the public programme catalogue: visitors see active programmes only (policy programs_public_read)
  {
    const all = await get(`${SB}/rest/v1/programs?select=id&active=eq.false&limit=1`, hdr);
    const body = await all.json().catch(() => null);
    out(Array.isArray(body) && body.length === 0, `programs: a visitor sees no inactive programme (${Array.isArray(body) ? body.length : `HTTP ${all.status}`})`);
  }
  // public lists keep their hidden columns hidden
  for (const [table, cols] of [["equine_fleet", "microchip_iso_id"], ["equine_fleet", "stall_cctv_rtsp_url"], ["school_hubs", "contact_email"], ["school_hubs", "revenue_share_percentage"]]) {
    const res = await get(`${SB}/rest/v1/${table}?select=${cols}&limit=1`, hdr);
    const body = await res.json().catch(() => null);
    out(!Array.isArray(body) || body.length === 0, `${table}.${cols}: visitor ${Array.isArray(body) ? `gets ${body.length} row(s)` : `refused (HTTP ${res.status}${body?.code ? ` ${body.code}` : ""})`}`);
  }
  // ---- 5. functions: staff and payment functions refuse a visitor (GET = read-only transaction: nothing can be written)
  const zero = "00000000-0000-0000-0000-000000000000";
  for (const [fn, qs] of [["application_review", `p_application=${zero}&p_to=approved&p_note=x`], ["application_enrol", `p_application=${zero}`],
    ["application_activate_account", `p_application=${zero}&p_role=PARENT&p_hub=${zero}`], ["application_submit", `p_application=${zero}&p_consent_version=x`],
    ["application_withdraw", `p_application=${zero}`], ["ingest_payment_event", "p_event_id=probe&p_order_id=probe&p_event_type=probe&p_payment_id=probe&p_amount_paise=1"],
    ["handle_new_user", ""], ["rls_auto_enable", ""]]) {
    const res = await get(`${SB}/rest/v1/rpc/${fn}${qs ? `?${qs}` : ""}`, hdr);
    const body = await res.json().catch(() => null);
    out([401, 403, 404].includes(res.status) || body?.code === "42501", `rpc ${fn}: visitor refused (HTTP ${res.status}${body?.code ? ` ${body.code}` : ""})`);
  }
  for (const [fn, qs] of [["consume_rate_limit", "p_bucket=lead:0000000000000000000000000000000000000000&p_limit=1&p_window_seconds=60"],
    ["submit_lead_v2", "p_type=cadet&p_gate=parents&p_name=probe&p_email=&p_phone=&p_payload=%7B%7D&p_privacy_version=probe&p_consent=true&p_attribution=%7B%7D&p_idempotency_key=probe_readonly_000001"]]) {
    const res = await get(`${SB}/rest/v1/rpc/${fn}?${qs}`, hdr);
    const body = await res.json().catch(() => null);
    // server-only since 20261205002300 (applied live on 5 Dec 2026): a visitor reaching either one is a failure
    const refused = [401, 403].includes(res.status) || body?.code === "42501";
    out(refused, `rpc ${fn}: visitor ${refused ? "refused" : `can call it (HTTP ${res.status}${body?.code ? ` ${body.code}` : ""}); re-apply 20261205002300`}`);
  }
  // ---- 6. storage: no bucket list, no listing of private buckets
  {
    const res = await get(`${SB}/storage/v1/bucket`, hdr);
    const body = await res.json().catch(() => null);
    out(!Array.isArray(body) || body.length === 0, `storage bucket list: visitor ${Array.isArray(body) ? `sees ${body.length}` : `refused (HTTP ${res.status})`}`);
  }
  for (const bucket of ["application-documents", "private-documents", "user-uploads", "motion-lab", "website-assets"]) {
    const res = await fetch(`${SB}/storage/v1/object/list/${bucket}`, { method: "POST", headers: { ...hdr, "content-type": "application/json" }, body: JSON.stringify({ prefix: "", limit: 5 }), signal: AbortSignal.timeout(15000) });
    const body = await res.json().catch(() => null);
    out(!Array.isArray(body) || body.length === 0, `storage ${bucket}: visitor lists ${Array.isArray(body) ? `${body.length} object(s)` : `nothing (HTTP ${res.status})`}`);
  }
  // ---- 7. auth settings a visitor can see
  {
    const res = await get(`${SB}/auth/v1/settings`, hdr);
    const s = await res.json().catch(() => ({}));
    out(s.mailer_autoconfirm === false, `e-mail sign-ups must confirm their address (mailer_autoconfirm=${s.mailer_autoconfirm})`);
    out(s.sms_autoconfirm !== true, `phone sign-ups must confirm a code (sms_autoconfirm=${s.sms_autoconfirm})`);
    out(null, `sign-up methods: email=${s.external?.email} phone=${s.external?.phone} google=${s.external?.google} anonymous=${s.external?.anonymous_users ?? "n/a"}`);
    out(s.external?.anonymous_users !== true, "anonymous Supabase sign-ins are off");
  }
}

console.log(`---- ${pass} passed, ${fail} failed, ${blocked} blocked by the platform firewall, ${info} informational`);
process.exit(fail ? 1 : 0);
