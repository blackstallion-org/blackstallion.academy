import { createHash, randomBytes } from "node:crypto";
import { restHeaders, supabaseConfig } from "@/lib/supabase/rest";

/**
 * Server-side rate limiting for public endpoints (lead forms, trustee unlock, credential lookups).
 *
 * Two layers:
 *  1. An in-process fixed-window counter. Always on. On serverless hosting each instance keeps its own counts, so
 *     this alone is a speed bump, not a guarantee.
 *  2. The database limiter `public.consume_rate_limit` (supabase/migrations/20261023000700_website_intake.sql),
 *     shared by every instance, used whenever Supabase is configured. It is called with the server's secret key when one
 *     is set (security audit, 5 Dec 2026), so migration 20261205002300 can stop visitors calling it directly.
 *     If that call fails: the sign-in and sign-up kinds (AUTH_KINDS) are refused, because Supabase Auth shares the outage and
 *     a password-guessing run must not get the weaker per-instance limit; every other kind keeps the in-process limit.
 *     A configuration answer (401/403/404: wrong key, function missing or revoked) is logged and never locks anyone out.
 *
 * The client key (usually the forwarded IP) is hashed with a server-only salt before it leaves this module, so the
 * raw address is never stored and a visitor cannot target someone else's bucket.
 */

// Kinds are letters only (the database limiter accepts `^[a-z]{2,16}:` buckets).
export type RateKind = "lead" | "vote" | "trustee" | "verify" | "login" | "document" | "signup" | "application" | "smssend" | "smsphone" | "smscheck";
export type RateRule = { limit: number; windowSeconds: number };

export const RATE_RULES: Record<RateKind, RateRule> = {
  /** Phone sign-in: texts cost money and can be abused to message strangers, so a visitor, and a number, get few. */
  smssend: { limit: 5, windowSeconds: 900 },
  smsphone: { limit: 3, windowSeconds: 900 },
  smscheck: { limit: 10, windowSeconds: 900 },
  lead: { limit: 5, windowSeconds: 600 },
  /** The anonymous student vote (/vote, 1 Dec 2026): generous per connection, because a whole class shares one school network
   *  (review, 3 Dec 2026: 3 per 10 minutes locked out the fourth student); repeat votes are caught by the idempotency key. */
  vote: { limit: 40, windowSeconds: 600 },
  trustee: { limit: 8, windowSeconds: 900 },
  verify: { limit: 30, windowSeconds: 600 },
  login: { limit: 8, windowSeconds: 900 },
  document: { limit: 12, windowSeconds: 600 },
  signup: { limit: 5, windowSeconds: 3600 },
  application: { limit: 40, windowSeconds: 600 },
};

const processSalt = randomBytes(32).toString("hex");
const memory = new Map<string, { windowStart: number; hits: number }>();
const MAX_BUCKETS = 10_000;

/**
 * Every server instance must hash a visitor to the same bucket, or the shared database limit is split per instance. Without
 * RATE_LIMIT_SALT or TRUSTEE_SESSION_SECRET, derive a stable salt from the server-only Supabase secret before falling back to a
 * per-process one (security audit F-11, 4 Nov 2026).
 */
function salt() {
  if (process.env.RATE_LIMIT_SALT) return process.env.RATE_LIMIT_SALT;
  if (process.env.TRUSTEE_SESSION_SECRET) return process.env.TRUSTEE_SESSION_SECRET;
  const secret = process.env.SUPABASE_SECRET_KEY;
  return secret ? createHash("sha256").update(`bsah-rate-limit:${secret}`).digest("hex") : processSalt;
}

/** Opaque bucket id: "<kind>:<40 hex>". */
export function bucketFor(kind: RateKind, clientKey: string): string {
  const digest = createHash("sha256").update(`${salt()}:${kind}:${clientKey || "unknown"}`).digest("hex");
  return `${kind}:${digest.slice(0, 40)}`;
}

/** In-process fixed window. Returns true while under the limit. */
export function consumeMemory(bucket: string, rule: RateRule, now = Date.now()): boolean {
  const windowMs = rule.windowSeconds * 1000;
  const windowStart = Math.floor(now / windowMs) * windowMs;
  const entry = memory.get(bucket);
  if (!entry || entry.windowStart !== windowStart) {
    if (memory.size >= MAX_BUCKETS) {
      for (const [key, value] of memory) if (value.windowStart < windowStart) memory.delete(key);
      if (memory.size >= MAX_BUCKETS) memory.clear();
    }
    memory.set(bucket, { windowStart, hits: 1 });
    return rule.limit >= 1;
  }
  entry.hits += 1;
  return entry.hits <= rule.limit;
}

/** Test helper: forget all in-process counts. */
export function resetMemoryLimiter() {
  memory.clear();
}

type DbConfig = { url?: string; key?: string; fetchImpl?: typeof fetch };
type Layer = "memory" | "database" | "unavailable";

/** Kinds that guard Supabase Auth (passwords, codes, sign-ups): refused while the shared limiter cannot be reached. */
export const AUTH_KINDS: ReadonlySet<RateKind> = new Set<RateKind>(["login", "signup", "smssend", "smsphone", "smscheck"]);

function dbUnavailable(kind: RateKind, reason: string): { allowed: boolean; layer: Layer } {
  console.error(JSON.stringify({ event: "rate_limit.db_unavailable", kind, reason }));
  return AUTH_KINDS.has(kind) ? { allowed: false, layer: "unavailable" } : { allowed: true, layer: "memory" };
}

/**
 * Consume one hit for `kind` and `clientKey`. Resolves to { allowed, layer } where layer says which limiter decided
 * ("unavailable": the shared limiter could not be reached and this kind fails closed).
 */
export async function consumeRateLimit(kind: RateKind, clientKey: string, db: DbConfig = {}): Promise<{ allowed: boolean; layer: Layer }> {
  const rule = RATE_RULES[kind];
  const bucket = bucketFor(kind, clientKey);
  if (!consumeMemory(bucket, rule)) return { allowed: false, layer: "memory" };
  // Same settings as every other Supabase call (lib/supabase/rest.ts), including the NEXT_PUBLIC_ names; reading only
  // SUPABASE_URL here silently dropped to the per-instance memory limit when the project used the other names (17 Nov 2026 audit).
  const config = supabaseConfig();
  const url = db.url ?? config?.url;
  const key = db.key ?? config?.secret ?? config?.publishable;
  if (!url || !key) return { allowed: true, layer: "memory" }; // no database configured (local development): memory only
  let res: Response;
  try {
    res = await (db.fetchImpl ?? fetch)(`${url}/rest/v1/rpc/consume_rate_limit`, {
      method: "POST",
      headers: restHeaders(key),
      body: JSON.stringify({ p_bucket: bucket, p_limit: rule.limit, p_window_seconds: rule.windowSeconds }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    return dbUnavailable(kind, "network");
  }
  if (res.status === 401 || res.status === 403 || res.status === 404) {
    console.error(JSON.stringify({ event: "rate_limit.db_misconfigured", kind, status: res.status }));
    return { allowed: true, layer: "memory" };
  }
  if (!res.ok) return dbUnavailable(kind, `status ${res.status}`);
  const body: unknown = await res.json().catch(() => null);
  if (body === false) return { allowed: false, layer: "database" };
  if (body === true) return { allowed: true, layer: "database" };
  return dbUnavailable(kind, "unexpected answer");
}
