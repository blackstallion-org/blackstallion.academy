"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { logAdminError } from "@/lib/admin/server";
import { hubs } from "@/lib/content/schools";
import { normalizeToken } from "@/lib/passport/token";
import { consumeRateLimit } from "@/lib/security/rate-limit";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Passport actions for /p/[token] (founder's engineering directive, 30 Nov 2026). Every write runs as the signed-in person, so the
 * database's Row Level Security and the claim function decide what is allowed (supabase/live/migrations/20261130002000_passport_tokens.sql):
 *  - claimPassport: a guardian activates an unclaimed cadet token (single use; demo specimens can never be claimed);
 *  - logAttendance: an instructor of the cadet's hub logs a verified session (one tap);
 *  - prepareClip / finishClip: the 10-second riding clip goes from the iPad straight to the private `session-clips` bucket through a
 *    one-time signed upload URL (the motion-lab pattern), at cadets/{cadet_id}/sessions/{attendance_id}.mp4.
 */

async function clientKey(prefix: string) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim().slice(0, 64);
  return `${prefix}:${ip}`;
}

export type ActionResult = { ok: true; message?: string } | { ok: false; message: string };

/** claim_passport's error codes (supabase/live/migrations/20261130002000_passport_tokens.sql), in words for the guardian. */
const CLAIM_ERRORS: Record<string, string> = {
  RATE_LIMITED: "Too many attempts just now. Please wait and try again.",
  PARENT_ACCOUNT_REQUIRED: "Passports are activated from a parent or guardian account. Sign in with the account you use as a parent.",
  INVALID_INPUT: "Please check the names and the date of birth.",
  UNKNOWN_TOKEN: "That passport code was not issued by the academy.",
  DEMO_TOKEN: "This is a demonstration passport and cannot be activated.",
  REVOKED: "This passport has been withdrawn. Please contact parents@blackstallion.academy.",
  ALREADY_CLAIMED: "This passport has already been activated. If that was not you, contact parents@blackstallion.academy.",
  HUB_INVALID: "That school hub is not open for activation yet.",
  HUB_MISMATCH: "This passport was printed for a different hub. Choose the hub named on the passport.",
  PASSPORT_CODE_IN_USE: "This passport code is already linked to a cadet. Please contact parents@blackstallion.academy.",
};

const Activate = z.object({
  token: z.string(),
  cadetFirst: z.string().trim().min(1, "Enter the cadet's first name.").max(60),
  cadetLast: z.string().trim().min(1, "Enter the cadet's last name.").max(60),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter the date of birth."),
  hub: z.enum(hubs.map((h) => h.slug) as [string, ...string[]], { message: "Choose the school hub." }),
  guardian: z.string().trim().min(2, "Enter the parent or guardian's name.").max(120),
});

/** Ages 6 to 17 on the day of activation (the academy's cadet ages). */
function ageOk(dob: string, now = new Date()) {
  const d = new Date(`${dob}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return false;
  let age = now.getUTCFullYear() - d.getUTCFullYear();
  const m = now.getUTCMonth() - d.getUTCMonth();
  if (m < 0 || (m === 0 && now.getUTCDate() < d.getUTCDate())) age--;
  return age >= 6 && age <= 17;
}

export async function claimPassport(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  const parsed = Activate.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  const v = parsed.data;
  const token = normalizeToken(v.token);
  if (!token) return { ok: false, message: "That passport code is not valid." };
  if (!ageOk(v.dob)) return { ok: false, message: "Cadets are 6 to 17 years old. Please check the date of birth." };

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Passport activation is not switched on yet." };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { ok: false, message: "Please sign in first, with your phone or email." };
  if (!(await consumeRateLimit("verify", await clientKey(auth.user.id))).allowed) return { ok: false, message: "Too many attempts just now. Please wait a few minutes." };

  const { data: hub } = await supabase.from("school_hubs").select("id").eq("slug", v.hub).maybeSingle();
  if (!hub) return { ok: false, message: "That school hub is not open for activation yet." };
  const { data, error } = await supabase.rpc("claim_passport", {
    p_token: token,
    p_cadet_first: v.cadetFirst,
    p_cadet_last: v.cadetLast,
    p_dob: v.dob,
    p_hub: hub.id,
    p_guardian_name: v.guardian,
  });
  if (error) {
    logAdminError("passport.claim_failed", error);
    return { ok: false, message: "The passport could not be activated. Please try again." };
  }
  const result = (data ?? {}) as { ok?: boolean; error?: string };
  if (result.ok) return { ok: true, message: "Your Sovereign Passport is active." };
  return { ok: false, message: CLAIM_ERRORS[result.error ?? ""] ?? "The passport could not be activated. Please try again." };
}

/** Finds the cadet behind a token as the signed-in instructor sees it (RLS: own hub only). */
async function instructorCadet(token: string) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: "Not available." as const };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { error: "Sign in as an instructor first." as const };
  const { data: t } = await supabase.from("passport_tokens").select("cadet_id, school_hub_id, assigned_horse_id, status").eq("token_code", token).maybeSingle();
  if (!t || t.status !== "CLAIMED" || !t.cadet_id) return { error: "This passport is not active at your hub." as const };
  return { supabase, userId: auth.user.id, cadetId: t.cadet_id as string, hubId: t.school_hub_id as string, horseId: (t.assigned_horse_id as string | null) ?? null };
}

export async function logAttendance(rawToken: string): Promise<{ ok: true; attendanceId: string; at: string } | { ok: false; message: string }> {
  const token = normalizeToken(rawToken);
  if (!token) return { ok: false, message: "That passport code is not valid." };
  const c = await instructorCadet(token);
  if ("error" in c) return { ok: false, message: c.error as string };
  const { data, error } = await c.supabase
    .from("session_attendance")
    .insert({ cadet_id: c.cadetId, instructor_id: c.userId, hub_id: c.hubId, horse_id: c.horseId })
    .select("id, logged_at")
    .single();
  if (error || !data) {
    logAdminError("passport.attendance_failed", error);
    return { ok: false, message: "Attendance could not be logged. Only an instructor of this cadet's hub can log it." };
  }
  return { ok: true, attendanceId: data.id as string, at: data.logged_at as string };
}

const MAX_CLIP_BYTES = 8 * 1024 * 1024;
const Clip = z.object({ token: z.string(), attendanceId: z.string().uuid(), bytes: z.number().int().min(1).max(MAX_CLIP_BYTES), type: z.literal("video/mp4") });

export async function prepareClip(raw: z.input<typeof Clip>): Promise<{ ok: true; url: string; path: string } | { ok: false; message: string }> {
  const parsed = Clip.safeParse(raw);
  if (!parsed.success) return { ok: false, message: raw.bytes > MAX_CLIP_BYTES ? "The clip is larger than 8 MB." : "Only MP4 clips can be uploaded." };
  const token = normalizeToken(parsed.data.token);
  if (!token) return { ok: false, message: "That passport code is not valid." };
  const c = await instructorCadet(token);
  if ("error" in c) return { ok: false, message: c.error as string };
  const path = `cadets/${c.cadetId}/sessions/${parsed.data.attendanceId}.mp4`;
  // The attendance row must belong to this cadet and be writable by this instructor (RLS: the instructor who logged it). An update
  // that changes no row is a refusal, not a success (review, 30 Nov 2026): the clip then stays queued instead of being orphaned.
  const { data: rows, error: rowError } = await c.supabase
    .from("session_attendance")
    .update({ clip_path: path, clip_status: "PENDING_UPLOAD" })
    .eq("id", parsed.data.attendanceId)
    .eq("cadet_id", c.cadetId)
    .select("id");
  if (rowError || !rows || rows.length !== 1) {
    if (rowError) logAdminError("passport.clip_row_failed", rowError);
    return { ok: false, message: "This clip belongs to a session logged by another instructor. Sign in as that instructor to send it; it stays on this device." };
  }
  const { data, error } = await c.supabase.storage.from("session-clips").createSignedUploadUrl(path, { upsert: true });
  if (error || !data) {
    logAdminError("passport.clip_sign_failed", error);
    return { ok: false, message: "The upload could not be prepared. The clip stays queued on this device." };
  }
  return { ok: true, url: data.signedUrl, path };
}

export async function finishClip(rawToken: string, attendanceId: string): Promise<ActionResult> {
  const token = normalizeToken(rawToken);
  if (!token || !z.string().uuid().safeParse(attendanceId).success) return { ok: false, message: "Not valid." };
  const c = await instructorCadet(token);
  if ("error" in c) return { ok: false, message: c.error as string };
  const dir = `cadets/${c.cadetId}/sessions`;
  const file = `${attendanceId}.mp4`;
  const { data } = await c.supabase.storage.from("session-clips").list(dir, { search: file, limit: 5 });
  if (!data?.some((o) => o.name === file)) return { ok: false, message: "The clip did not arrive. It stays queued on this device." };
  const { data: rows, error } = await c.supabase
    .from("session_attendance")
    .update({ clip_status: "UPLOADED" })
    .eq("id", attendanceId)
    .eq("cadet_id", c.cadetId)
    .select("id");
  if (error || !rows || rows.length !== 1) return { ok: false, message: "The clip arrived but could not be marked. It stays queued and will try again." };
  return { ok: true };
}
