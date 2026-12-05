import { connection } from "next/server";
import { cameraForViewer, signStreamToken, streamKey } from "@/lib/stream/token";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { webhookUrl } from "@/lib/env";

/**
 * "My Stallion Live" playback token (founder's engineering directive, Part 04). It requires a signed-in session. RLS resolves the
 * viewer's single allowed stall camera: their own cadet's assigned stallion, in their own hub. The answer is a 15-minute RS256 JWT
 * for that one MediaMTX path, so a shared link stops working and no one can open another school's cameras.
 * Optional `?cadet=<uuid>` when a guardian has more than one cadet.
 */
const NO_STORE = { "cache-control": "no-store", "x-robots-tag": "noindex" };

export async function GET(request: Request) {
  await connection();
  const key = streamKey();
  const supabase = await createSupabaseServerClient();
  if (!key || !supabase) return Response.json({ error: "not_configured" }, { status: 503, headers: NO_STORE });
  const cadet = new URL(request.url).searchParams.get("cadet") ?? undefined;
  if (cadet && !/^[0-9a-f-]{36}$/i.test(cadet)) return Response.json({ error: "bad_request" }, { status: 400, headers: NO_STORE });
  const cam = await cameraForViewer(supabase, cadet);
  if ("error" in cam) return Response.json({ error: cam.error }, { status: cam.error === "signin" ? 401 : 404, headers: NO_STORE });
  const signed = signStreamToken(key, { subject: cam.userId, path: cam.path });
  // https only in production: the signed viewing token travels in this URL
  const base = webhookUrl("STREAM_BASE_URL", process.env.STREAM_BASE_URL)?.replace(/\/$/, "");
  return Response.json(
    { ...signed, hls: base ? `${base}/${cam.path}/index.m3u8?jwt=${signed.token}` : null, whep: base ? `${base}/${cam.path}/whep` : null },
    { headers: NO_STORE },
  );
}
