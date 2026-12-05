import "server-only";
import { redirect } from "next/navigation";
import { fetchStaffProfile, isStaffRole } from "@/lib/auth/admin";
import { HUB_ADMIN_ROLE } from "@/lib/auth/command";
import { isAdmissionsRole } from "@/lib/registration/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * The signed-in staff, admissions or hub-admin account for /admin/mfa, WITHOUT the second-factor check (that page is where
 * the second factor is added and passed). Anyone else goes to the sign-in page. The role is read from the database under
 * RLS. A hub administrator (Command Center, 5 Dec 2026) needs the second factor too, so they may enrol here; it shows them
 * no data, and afterwards they go to their own hub's Command Center.
 */
export async function requirePrivilegedSession() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/login?e=unconfigured");
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");
  const profile = await fetchStaffProfile(supabase as unknown as Parameters<typeof fetchStaffProfile>[0], auth.user.id);
  const role = profile?.role;
  const hubAdmin = role === HUB_ADMIN_ROLE;
  if (!hubAdmin && !isStaffRole(role) && !isAdmissionsRole(role)) redirect("/admin/login?e=forbidden");
  return { supabase, user: auth.user, home: isStaffRole(role) ? "/admin" : hubAdmin ? "/admin/command" : "/admin/applications" };
}
