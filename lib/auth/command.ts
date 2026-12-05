import { redirect } from "next/navigation";
import { isStaffRole } from "@/lib/auth/admin";
import { needsSecondFactor } from "@/lib/auth/mfa";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Scope } from "@/lib/admin/command-center";

/** Hub administrators may open the Command Center for their own hub only (owner decision, 5 Dec 2026). */
export const HUB_ADMIN_ROLE = "SCHOOL_ADMIN";

export type CommandProfile = { display_name: string; role: string; hub_id: string | null };

type RowQuery = {
  from: (table: string) => {
    select: (cols: string) => { eq: (col: string, v: string) => { maybeSingle: () => PromiseLike<{ data: Record<string, unknown> | null; error: unknown }> } };
  };
};

/** The caller's own role row under RLS: live public.users (with hub), else the website-only public.profiles. */
export async function fetchCommandProfile(supabase: RowQuery, userId: string): Promise<CommandProfile | null> {
  const live = await supabase.from("users").select("full_name, role, hub_id").eq("id", userId).maybeSingle();
  if (!live.error && live.data) {
    const hub = typeof live.data.hub_id === "string" && live.data.hub_id ? live.data.hub_id : null;
    return { display_name: String(live.data.full_name ?? "Staff"), role: String(live.data.role ?? ""), hub_id: hub };
  }
  const site = await supabase.from("profiles").select("display_name, role").eq("id", userId).maybeSingle();
  if (!site.error && site.data) return { display_name: String(site.data.display_name ?? "Staff"), role: String(site.data.role ?? ""), hub_id: null };
  return null;
}

/**
 * Who sees what. Console staff (SUPER_ADMIN, and the website-only operations roles) see every hub; a hub administrator
 * with a hub sees that hub only; everyone else (parents, instructors, grooms, admissions, a hub admin without a hub)
 * sees nothing. This decides the page and the query scope only: the database (RLS and G38's checks) decides what each
 * read actually returns, so a wrong scope here can never show another hub's rows.
 */
export function commandScope(profile: CommandProfile | null): Scope | null {
  if (!profile) return null;
  if (isStaffRole(profile.role)) return { kind: "all" };
  if (profile.role === HUB_ADMIN_ROLE && profile.hub_id) return { kind: "hub", hubId: profile.hub_id };
  return null;
}

/**
 * Guard for /admin/command and its refresh action. Re-validates the session with Supabase Auth, reads the role fresh,
 * and applies the same second-factor step as the rest of the console (production, unless STAFF_MFA_REQUIRED=0).
 */
export async function requireCommandCenter() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/login?e=unconfigured");
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");
  const profile = await fetchCommandProfile(supabase as unknown as RowQuery, auth.user.id);
  const scope = commandScope(profile);
  if (!profile || !scope) redirect("/admin/login?e=forbidden");
  if (await needsSecondFactor(supabase)) redirect("/admin/mfa");
  return { supabase, user: auth.user, profile, scope };
}
