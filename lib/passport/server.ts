import "server-only";
import { hubBySlug } from "@/lib/content/schools";
import { consumeRateLimit } from "@/lib/security/rate-limit";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isDemoToken, normalizeToken } from "./token";

/**
 * What /p/[token] shows, decided on the server by the token's state and who is looking (founder's engineering directive, Part 02):
 *  - an unclaimed cadet token: the Activate Sovereign Passport form (the guardian signs in first, by phone or email);
 *  - a signed-in INSTRUCTOR of the token's hub: the Instructor Arena Action Sheet (attendance + 10-second clip);
 *  - anyone else, once claimed: the read-only Verification Seal (name, rank, riding hours, hub, STPCI/EFI status).
 * The database decides what each person can read (supabase/live/migrations/20261130002000_passport_tokens.sql): the public status
 * function returns only seal fields, and the instructor's rows come back only through Row Level Security for their own hub.
 * Phone, address, date of birth, medical and payment fields are never selected here.
 */

/** Live rank codes (cadets.current_rank) shown with the site's rank names (Squire → Outrider → Cavalier → Sovereign Cadet). */
export const RANK_LABEL: Record<string, string> = {
  CADET_SQUIRE: "Squire",
  CADET_RIDER: "Outrider",
  CADET_KNIGHT: "Cavalier",
  SOVEREIGN_LANCER: "Sovereign Cadet",
};
export const rankLabel = (code: unknown) => (typeof code === "string" && RANK_LABEL[code]) || "Squire";

export type Seal = { name: string; rank: string; ridingHours: number; hub: string; efiRegistered: boolean };
export type ActionSheet = { tokenCode: string; cadetId: string; hubId: string; horseId: string | null; name: string; rank: string; horse: string | null };

export type PassportView =
  | { kind: "invalid" }
  | { kind: "unconfigured"; token: string }
  | { kind: "busy"; token: string }
  | { kind: "unknown"; token: string }
  | { kind: "revoked"; token: string }
  | { kind: "demo"; token: string }
  | { kind: "activate"; token: string; signedIn: boolean }
  | { kind: "instructor"; token: string; sheet: ActionSheet }
  | { kind: "seal"; token: string; seal: Seal };

type StatusBody = {
  status?: string;
  kind?: string;
  first_name?: string;
  last_initial?: string;
  rank?: string;
  hub_slug?: string;
  riding_hours?: number;
  efi_registered?: boolean;
};

type Client = NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>;

/** The signed-in instructor's view of a cadet, through RLS (an instructor of another hub gets no row back). */
async function instructorSheet(supabase: Client, userId: string, token: string): Promise<ActionSheet | null> {
  const { data: me } = await supabase.from("users").select("role, hub_id").eq("id", userId).maybeSingle();
  if (!me || me.role !== "INSTRUCTOR" || !me.hub_id) return null;
  const { data: t } = await supabase
    .from("passport_tokens")
    .select("cadet_id, school_hub_id, status")
    .eq("token_code", token)
    .maybeSingle();
  if (!t || t.status !== "CLAIMED" || !t.cadet_id || t.school_hub_id !== me.hub_id) return null;
  const { data: c } = await supabase
    .from("cadets")
    .select("id, first_name, last_name, current_rank, hub_id, assigned_horse_id")
    .eq("id", t.cadet_id)
    .maybeSingle();
  if (!c || c.hub_id !== me.hub_id) return null;
  let horse: string | null = null;
  if (c.assigned_horse_id) {
    const { data: h } = await supabase.from("equine_fleet").select("name").eq("id", c.assigned_horse_id).maybeSingle();
    horse = h?.name ?? null;
  }
  return {
    tokenCode: token,
    cadetId: c.id,
    hubId: c.hub_id,
    horseId: c.assigned_horse_id ?? null,
    name: `${c.first_name} ${c.last_name}`.trim(),
    rank: rankLabel(c.current_rank),
    horse,
  };
}

/**
 * `clientKey` identifies the visitor (their address). The database's own limit sees only this server's address, so each visitor is
 * limited here first (the "verify" rule: 30 look-ups per 10 minutes), as /verify does (review, 30 Nov 2026).
 */
export async function resolvePassportView(rawToken: unknown, clientKey?: string): Promise<PassportView> {
  const token = normalizeToken(rawToken);
  if (!token) return { kind: "invalid" };
  if (clientKey !== undefined && !(await consumeRateLimit("verify", `passport:${clientKey}`)).allowed) return { kind: "busy", token };
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { kind: "unconfigured", token };

  const { data: auth } = await supabase.auth.getUser();
  const user = auth?.user ?? null;
  if (user) {
    const sheet = await instructorSheet(supabase, user.id, token);
    if (sheet) return { kind: "instructor", token, sheet };
  }

  const { data, error } = await supabase.rpc("passport_token_status", { p_code: token });
  if (error) return { kind: "unconfigured", token };
  const body = (data ?? {}) as StatusBody;
  switch (body.status) {
    case "CLAIMED":
      return {
        kind: "seal",
        token,
        seal: {
          name: [body.first_name, body.last_initial ? `${body.last_initial}.` : ""].filter(Boolean).join(" "),
          rank: rankLabel(body.rank),
          ridingHours: typeof body.riding_hours === "number" ? body.riding_hours : 0,
          // The public codename for the hub (no school is named publicly); never the school's own name.
          hub: (body.hub_slug && hubBySlug(body.hub_slug)?.short) || "BSAH academy hub",
          efiRegistered: body.efi_registered === true,
        },
      };
    case "UNCLAIMED":
      if (body.kind === "DEMO" || isDemoToken(token)) return { kind: "demo", token };
      return { kind: "activate", token, signedIn: Boolean(user) };
    case "REVOKED":
      return { kind: "revoked", token };
    case "RATE_LIMITED":
      return { kind: "busy", token };
    case "UNAVAILABLE":
      return { kind: "unconfigured", token };
    default:
      return { kind: "unknown", token };
  }
}
