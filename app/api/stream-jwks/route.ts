import { connection } from "next/server";
import { jwks, streamKey } from "@/lib/stream/token";

/** Public key set MediaMTX uses to verify stall-cam playback tokens (authJWTJWKS in docs/CCTV_MEDIAMTX.md). Public by design. */
export async function GET() {
  await connection();
  const key = streamKey();
  if (!key) return Response.json({ keys: [] }, { status: 503, headers: { "cache-control": "no-store" } });
  return Response.json(jwks(key), { headers: { "cache-control": "public, max-age=300" } });
}
