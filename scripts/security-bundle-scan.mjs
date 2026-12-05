#!/usr/bin/env node
// Scans what a production build sends to browsers (.next/static, plus public/) for secrets and for the names of server-only
// settings (security audit, 5 Dec 2026). Run after `npm run build`; CI runs it on every push. Exits 1 on any finding.
// Prints file names and the kind of finding only, never the matched text.
//   usage: node scripts/security-bundle-scan.mjs [build dir, default .next]
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const buildDir = path.resolve(root, process.argv[2] ?? ".next");
const targets = [path.join(buildDir, "static"), path.join(root, "public")];
if (!existsSync(targets[0])) {
  console.error(`no build output at ${path.relative(root, targets[0])}: run npm run build first`);
  process.exit(2);
}

const PATTERNS = [
  ["Supabase secret key", /sb_secret_[A-Za-z0-9_-]{16,}/],
  ["service-role JWT", /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]*?(c2VydmljZV9yb2xl|InNlcnZpY2Vfcm9sZS|JzZXJ2aWNlX3JvbGUi)[A-Za-z0-9_-]*\.[A-Za-z0-9_-]{10,}/],
  ["Resend API key", /\bre_[A-Za-z0-9]{8,}_[A-Za-z0-9]{12,}\b/],
  ["Razorpay live secret", /\brzp_live_[A-Za-z0-9]{10,}\b/],
  ["private key", /-----BEGIN (RSA |EC |OPENSSH |)PRIVATE KEY-----/],
  ["Stripe-style secret", /\bsk_(live|test)_[A-Za-z0-9]{16,}\b/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{30,}\b/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
];
// Server-only setting names: their presence in browser code means server configuration leaked into a client bundle.
const SERVER_NAMES = ["SUPABASE_SECRET_KEY", "RESEND_API_KEY", "RAZORPAY_KEY_SECRET", "RAZORPAY_WEBHOOK_SECRET", "TURNSTILE_SECRET_KEY",
  "TRUSTEE_SESSION_SECRET", "TRUSTEE_INVITATIONS_JSON", "STREAM_JWT_PRIVATE_KEY", "LEAD_WEBHOOK_SECRET", "RATE_LIMIT_SALT"];
const TEXT = /\.(js|mjs|cjs|css|html|json|txt|map|svg|xml|webmanifest)$/i;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) yield* files(full);
    else yield full;
  }
}

const findings = [];
let scanned = 0;
for (const dir of targets) {
  if (!existsSync(dir)) continue;
  for (const file of files(dir)) {
    const rel = path.relative(root, file);
    if (/\.map$/i.test(file) && file.startsWith(targets[0])) findings.push([rel, "browser source map shipped"]);
    if (!TEXT.test(file) || statSync(file).size > 30 * 1024 * 1024) continue;
    const text = readFileSync(file, "utf8");
    scanned++;
    for (const [kind, re] of PATTERNS) if (re.test(text)) findings.push([rel, kind]);
    if (file.startsWith(targets[0])) for (const name of SERVER_NAMES) if (text.includes(name)) findings.push([rel, `server setting name ${name}`]);
  }
}

console.log(`security bundle scan: ${scanned} text files in ${targets.map((t) => path.relative(root, t)).join(", ")}`);
if (findings.length) {
  for (const [file, kind] of findings) console.log(`FAIL  ${file}: ${kind}`);
  console.log(`---- ${findings.length} finding(s)`);
  process.exit(1);
}
console.log("PASS  no secrets, server setting names or source maps in browser-facing files");
