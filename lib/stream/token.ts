import "server-only";
import { createHash, createPrivateKey, createPublicKey, sign as rsaSign, type KeyObject } from "node:crypto";

/**
 * Stall-cam playback tokens (founder's engineering directive, Part 04 · layer 4). When a parent or cadet opens "My Stallion Live", the
 * server checks their session, finds the one stall camera their Row Level Security allows (their cadet's assigned stallion, in their own
 * hub), and issues a 15-minute RS256 JWT valid for that single MediaMTX path. MediaMTX verifies it against /api/stream-jwks
 * (docs/CCTV_MEDIAMTX.md). No dependency: Node's crypto signs it.
 *
 * Keys: STREAM_JWT_PRIVATE_KEY (PKCS#8 PEM, RSA 2048+; "\n" escapes allowed). Without it, streaming answers "not configured".
 */
export const STREAM_TOKEN_SECONDS = 15 * 60;

const b64url = (input: Buffer | string) => Buffer.from(input).toString("base64url");

export function streamKey(pem = process.env.STREAM_JWT_PRIVATE_KEY): KeyObject | null {
  if (!pem) return null;
  try {
    return createPrivateKey(pem.replace(/\\n/g, "\n"));
  } catch {
    return null;
  }
}

/** RFC 7638 thumbprint of the public key, used as the key id. */
export function keyId(key: KeyObject): string {
  const jwk = createPublicKey(key).export({ format: "jwk" }) as { e: string; n: string };
  return createHash("sha256").update(JSON.stringify({ e: jwk.e, kty: "RSA", n: jwk.n })).digest("base64url").slice(0, 16);
}

export function jwks(key: KeyObject) {
  const jwk = createPublicKey(key).export({ format: "jwk" }) as Record<string, string>;
  return { keys: [{ kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", use: "sig", kid: keyId(key) }] };
}

/** One read permission for one path, in the claim MediaMTX reads by default (`mediamtx_permissions`). */
export function signStreamToken(key: KeyObject, opts: { subject: string; path: string; now?: number }) {
  const iat = Math.floor((opts.now ?? Date.now()) / 1000);
  const exp = iat + STREAM_TOKEN_SECONDS;
  const header = { alg: "RS256", typ: "JWT", kid: keyId(key) };
  const payload = { sub: opts.subject, iat, exp, mediamtx_permissions: [{ action: "read", path: opts.path }] };
  const input = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(payload))}`;
  const signature = rsaSign("RSA-SHA256", Buffer.from(input), key).toString("base64url");
  return { token: `${input}.${signature}`, expiresAt: new Date(exp * 1000).toISOString(), path: opts.path };
}

type Client = {
  auth: { getUser: () => Promise<{ data: { user: { id: string } | null } }> };
  from: (t: string) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
};

/**
 * The single camera this viewer may watch: their own cadet's assigned stallion, in that cadet's hub. Every read runs as the viewer, so
 * RLS (parent_own_cadets, stall_cameras policies) is the gate; the hub comparison is checked here again.
 */
export async function cameraForViewer(supabase: Client, cadetId?: string): Promise<{ userId: string; path: string } | { error: "signin" | "none" }> {
  const { data: auth } = await supabase.auth.getUser();
  const user = auth?.user;
  if (!user) return { error: "signin" };
  // A family's child with an assigned stallion (a sibling without one must not make the camera look missing).
  let q = supabase.from("cadets").select("id, hub_id, assigned_horse_id").eq("parent_id", user.id).not("assigned_horse_id", "is", null);
  if (cadetId) q = q.eq("id", cadetId);
  const { data: cadet } = await q.limit(1).maybeSingle();
  if (!cadet?.assigned_horse_id) return { error: "none" };
  const { data: cam } = await supabase
    .from("stall_cameras")
    .select("stream_path, hub_id, is_active")
    .eq("horse_id", cadet.assigned_horse_id)
    .maybeSingle();
  if (!cam || !cam.is_active || cam.hub_id !== cadet.hub_id) return { error: "none" };
  return { userId: user.id, path: cam.stream_path as string };
}
