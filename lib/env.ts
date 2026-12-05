/**
 * Environment checks (security audit, 5 Dec 2026). Two jobs:
 *
 * 1. `checkEnv()` lists configuration mistakes that weaken security, by variable NAME only (never a value), and
 *    `reportEnvAtStartup()` logs them once when the server starts (instrumentation.ts → Vercel Logs, search "env.issue").
 *    It does not stop the server: the owner cannot see a crashed deployment's reason as easily as a log line, and the
 *    code below already refuses each unsafe setting where it is used.
 * 2. `outboundUrl()` and `webhookUrl()` decide where a secret may be sent. An API key is only ever sent over https to the
 *    provider's own host; a plain-http or foreign address in RESEND_API_URL / RAZORPAY_API_URL is ignored (the official
 *    address is used and the mistake is logged), and LEAD_WEBHOOK_URL / STREAM_BASE_URL must be https.
 *    Plain http is accepted only on a loopback host (it never leaves the machine), for the test suites' local receivers; the
 *    browser smoke test runs a production build against one. API keys go to a loopback host only outside production.
 *
 * No `import "server-only"`: instrumentation.ts loads this outside the React server layer. Nothing here returns a secret.
 */
type Env = Record<string, string | undefined>;
export type EnvIssue = { name: string; level: "error" | "warn"; problem: string };

const isProduction = (env: Env) => env.NODE_ENV === "production";
const LOOPBACK = /^(127\.0\.0\.1|localhost|\[::1\])$/;

function parse(value: string | undefined): URL | null {
  if (!value) return null;
  try {
    return new URL(value.trim());
  } catch {
    return null;
  }
}

/** True for https, or for http on a loopback host (traffic that never leaves the machine). */
function secureTransport(url: URL): boolean {
  if (url.protocol === "https:") return true;
  return url.protocol === "http:" && LOOPBACK.test(url.hostname);
}

const warned = new Set<string>();
function warnOnce(name: string, problem: string) {
  if (warned.has(name)) return;
  warned.add(name);
  console.error(JSON.stringify({ event: "env.issue", level: "error", name, problem }));
}

/**
 * The address to send a provider request to. `configured` is the optional override (e.g. RESEND_API_URL); it is used only
 * when it is https on one of `hosts` (or loopback http outside production). Anything else falls back to `fallback`, the
 * provider's official address, so the key never leaves for a host nobody vetted.
 */
export function outboundUrl(name: string, configured: string | undefined, fallback: string, hosts: readonly string[], env: Env = process.env): string {
  if (!configured) return fallback;
  const url = parse(configured);
  if (url && secureTransport(url) && (hosts.includes(url.hostname) || (!isProduction(env) && LOOPBACK.test(url.hostname)))) return url.toString();
  warnOnce(name, `ignored: must be https on ${hosts.join(" or ")}; using the official address`);
  return fallback;
}

/** A configured https address (or loopback http), or null when unset or unsafe (the feature stays off). */
export function webhookUrl(name: string, configured: string | undefined): string | null {
  if (!configured) return null;
  const url = parse(configured);
  if (url && secureTransport(url) && !url.username && !url.password) return url.toString();
  warnOnce(name, "ignored: must be an https address without credentials in it");
  return null;
}

export const RESEND_HOSTS = ["api.resend.com"] as const;
export const RAZORPAY_HOSTS = ["api.razorpay.com"] as const;

/** Decodes a legacy Supabase JWT key's role claim (no signature check: this only classifies the key). */
function jwtRole(key: string): string | null {
  const part = key.split(".")[1];
  if (!part) return null;
  try {
    const claims = JSON.parse(Buffer.from(part.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8")) as { role?: unknown };
    return typeof claims.role === "string" ? claims.role : null;
  } catch {
    return null;
  }
}
const isSecretKey = (key: string) => key.startsWith("sb_secret_") || (key.startsWith("eyJ") && jwtRole(key) === "service_role");

/** Every configuration problem that weakens security, by name. Pure: pass `env` to test. */
export function checkEnv(env: Env = process.env): EnvIssue[] {
  const issues: EnvIssue[] = [];
  const add = (name: string, level: EnvIssue["level"], problem: string) => issues.push({ name, level, problem });
  const prod = isProduction(env);

  // A secret in a NEXT_PUBLIC_ variable is compiled into the JavaScript every visitor downloads.
  for (const name of Object.keys(env)) {
    if (name.startsWith("NEXT_PUBLIC_") && /SECRET|SERVICE_ROLE|PRIVATE|PASSWORD/.test(name)) add(name, "error", "a secret-looking name is public: NEXT_PUBLIC_ variables ship to every browser");
  }
  for (const name of ["SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"]) {
    const key = env[name];
    if (key && isSecretKey(key)) add(name, "error", "holds the Supabase SECRET (service role) key; it must hold the publishable key");
  }

  const secret = env.SUPABASE_SECRET_KEY;
  if (secret && !isSecretKey(secret)) add("SUPABASE_SECRET_KEY", "error", "is not a Supabase secret key (sb_secret_… or a service_role JWT)");
  if (prod && (env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL) && !secret) {
    add("SUPABASE_SECRET_KEY", "warn", "unset: the shared rate limiter and lead intake fall back to the public key (required before migration 20261205002300)");
  }

  for (const name of ["SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SITE_URL", "STREAM_BASE_URL", "LEAD_WEBHOOK_URL"]) {
    const value = env[name];
    if (!value) continue;
    const url = parse(value);
    if (!url) add(name, "error", "is not a valid URL");
    else if (!secureTransport(url)) add(name, "error", "must use https");
    else if (url.username || url.password) add(name, "error", "must not carry credentials in the URL");
    else if (prod && LOOPBACK.test(url.hostname)) add(name, "warn", "points at this machine (loopback): only useful for local tests");
  }
  for (const [name, hosts] of [["RESEND_API_URL", RESEND_HOSTS], ["RAZORPAY_API_URL", RAZORPAY_HOSTS]] as const) {
    if (!env[name]) continue;
    const url = parse(env[name]);
    const allowed = url !== null && secureTransport(url) && ((hosts as readonly string[]).includes(url.hostname) || (!prod && LOOPBACK.test(url.hostname)));
    if (!allowed) add(name, "error", `ignored unless https on ${hosts.join(" or ")}`);
  }
  if (env.FORMSPREE_ENDPOINT && !/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(env.FORMSPREE_ENDPOINT) && prod) {
    add("FORMSPREE_ENDPOINT", "error", "ignored unless https://formspree.io/f/<form id>");
  }

  for (const name of ["TRUSTEE_SESSION_SECRET", "RATE_LIMIT_SALT", "RAZORPAY_WEBHOOK_SECRET", "LEAD_WEBHOOK_SECRET"]) {
    const value = env[name];
    if (value && value.length < 32) add(name, "error", "is shorter than 32 characters");
  }

  if (prod && env.STAFF_MFA_REQUIRED === "0") add("STAFF_MFA_REQUIRED", "error", "=0 turns the staff second factor off in production");
  const razorpay = ["RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET", "RAZORPAY_WEBHOOK_SECRET"].filter((n) => env[n]);
  if (razorpay.length && razorpay.length < 3) add("RAZORPAY_*", "warn", "only part of the Razorpay settings is present; payments stay off");
  if (Boolean(env.TURNSTILE_SECRET_KEY) !== Boolean(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)) add("TURNSTILE_*", "warn", "set both the secret and the site key, or neither");
  if (prod && !env.TURNSTILE_SECRET_KEY) add("TURNSTILE_SECRET_KEY", "warn", "unset: public forms rely on rate limits alone");
  return issues;
}

/** Logs each issue once, by name and problem only. Called from instrumentation.ts register(). */
export function reportEnvAtStartup(env: Env = process.env): EnvIssue[] {
  const issues = checkEnv(env);
  for (const issue of issues) console.error(JSON.stringify({ event: "env.issue", ...issue }));
  return issues;
}
