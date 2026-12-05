// HTTP checks against `next start` on 127.0.0.1 (production build, no Supabase configured, no network beyond loopback).
import { spawn } from "node:child_process";
const cwd = process.argv[2]; const port = 3917; const base = `http://127.0.0.1:${port}`;
const env = { ...process.env, NODE_ENV: "production", PORT: String(port) };
for (const k of Object.keys(env)) if (/SUPABASE|SECRET|RAZORPAY|RESEND|TURNSTILE|TRUSTEE|STREAM_JWT/.test(k)) delete env[k];
const srv = spawn("npx", ["next", "start", "-H", "127.0.0.1", "-p", String(port)], { cwd, env, stdio: "ignore", detached: true });
const results = []; const check = (name, ok, detail = "") => results.push(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
try {
  let up = false;
  for (let i = 0; i < 60 && !up; i++) { try { await fetch(base + "/api/health"); up = true; } catch { await new Promise((r) => setTimeout(r, 1000)); } }
  if (!up) throw new Error("server did not start");
  const home = await fetch(base + "/", { redirect: "manual" });
  const h = home.headers;
  check("H01 home: nosniff", h.get("x-content-type-options") === "nosniff");
  check("H02 home: X-Frame-Options DENY", h.get("x-frame-options") === "DENY");
  check("H03 home: HSTS", /max-age=\d{8,}/.test(h.get("strict-transport-security") ?? ""), h.get("strict-transport-security") ?? "missing");
  check("H04 home: CSP frame-ancestors none", (h.get("content-security-policy") ?? "").includes("frame-ancestors 'none'"));
  check("H05 home: CSP no unsafe-eval in script-src", !/script-src[^;]*'unsafe-eval'/.test(h.get("content-security-policy") ?? ""));
  check("H06 home: no x-powered-by", !h.has("x-powered-by"));
  check("H07 home: no Access-Control-Allow-Origin", !h.has("access-control-allow-origin"));
  for (const p of ["/admin", "/admin/command", "/admin/leads", "/admin/applications", "/account", "/enroll", "/sovereign"]) {
    const r = await fetch(base + p, { redirect: "manual" });
    const loc = r.headers.get("location") ?? "";
    check(`H08 ${p}: signed-out visitor is redirected to sign-in`, r.status >= 300 && r.status < 400 && /\/admin\/login/.test(loc), `${r.status} ${loc}`);
    check(`H09 ${p}: no-store`, /no-store/.test(r.headers.get("cache-control") ?? ""), r.headers.get("cache-control") ?? "");
  }
  for (const p of ["/dev/admin-dashboard", "/dev/command-center", "/dev/rigs", "/.env", "/.git/config", "/next.config.mjs", "/package.json", "/supabase/live/baseline/20261023_live_snapshot.sql", "/all_website_data.json"]) {
    const r = await fetch(base + p, { redirect: "manual" });
    check(`H10 ${p}: not served`, r.status === 404 || (r.status >= 300 && r.status < 400), String(r.status));
  }
  const pre = await fetch(base + "/api/stream-token", { method: "OPTIONS", headers: { Origin: "https://evil.example", "Access-Control-Request-Method": "POST" } });
  check("H11 cross-origin preflight gets no allow-origin", !pre.headers.has("access-control-allow-origin"), String(pre.status));
  const tok = await fetch(base + "/api/stream-token");
  check("H12 /api/stream-token without a session is refused", tok.status === 401 || tok.status === 403 || tok.status === 503, String(tok.status));
  const wh = await fetch(base + "/api/payments/razorpay", { method: "POST", body: "{}", headers: { "content-type": "application/json", "x-razorpay-signature": "00" } });
  check("H13 payment webhook with a bad signature is refused", wh.status === 401 || wh.status === 400 || wh.status === 503, String(wh.status));
  const act = await fetch(base + "/", { method: "POST", headers: { "Next-Action": "0000000000000000000000000000000000000000", Origin: "https://evil.example", "content-type": "text/plain;charset=UTF-8" }, body: "[]" });
  check("H14 forged server-action id from another origin does not succeed", act.status >= 400, String(act.status));
} catch (e) { results.push("BLOCKED " + e.message); }
finally { try { process.kill(-srv.pid); } catch {} }
console.log(results.join("\n"));
console.log(`SUMMARY pass=${results.filter((r) => r.startsWith("PASS")).length} fail=${results.filter((r) => r.startsWith("FAIL")).length} blocked=${results.filter((r) => r.startsWith("BLOCKED")).length}`);
