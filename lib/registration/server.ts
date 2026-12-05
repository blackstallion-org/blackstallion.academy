import "server-only";
import { redirect } from "next/navigation";
import { needsSecondFactor } from "@/lib/auth/mfa";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/** Roles that review applications (public.users.role on the live project). */
export const ADMISSIONS_ROLES: readonly string[] = ["SUPER_ADMIN", "ADMISSIONS"];
export const isAdmissionsRole = (role: unknown): role is string => typeof role === "string" && ADMISSIONS_ROLES.includes(role);

export type Account = { id: string; full_name: string; email: string; role: string; email_confirmed: boolean };

/**
 * The signed-in person and their operations account row (read under RLS: a user sees only their own row). `getUser()`
 * re-validates the session with Supabase Auth on every call, so a forged or expired cookie counts as signed out.
 */
export async function currentAccount() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { supabase: null, account: null } as const;
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { supabase, account: null } as const;
  const { data } = await supabase.from("users").select("id, full_name, email, role").eq("id", auth.user.id).maybeSingle();
  const account: Account = {
    id: auth.user.id,
    full_name: String(data?.full_name ?? auth.user.user_metadata?.full_name ?? "Member"),
    email: String(data?.email ?? auth.user.email ?? ""),
    role: String(data?.role ?? "PARENT"),
    email_confirmed: Boolean(auth.user.email_confirmed_at),
  };
  return { supabase, account } as const;
}

/** A signed-in account, or a redirect to the sign-in page that comes back to `next` afterwards. */
export async function requireAccount(next: string) {
  const { supabase, account } = await currentAccount();
  if (!supabase) redirect("/admin/login?e=unconfigured");
  if (!account) redirect(`/login?next=${encodeURIComponent(next)}`);
  return { supabase, account };
}

/** ADMISSIONS or SUPER_ADMIN, or a redirect. The database checks the role again in every function and policy. */
export async function requireAdmissions() {
  const { supabase, account } = await currentAccount();
  if (!supabase) redirect("/admin/login?e=unconfigured");
  if (!account) redirect("/admin/login");
  if (!isAdmissionsRole(account.role)) redirect("/admin/login?e=forbidden");
  if (await needsSecondFactor(supabase)) redirect("/admin/mfa"); // on in production unless STAFF_MFA_REQUIRED=0 (lib/auth/mfa.ts)
  return { supabase, account, profile: { display_name: account.full_name, role: account.role } };
}

/**
 * The registration functions' own rule messages (SQLSTATE 22023, raised by supabase/live/migrations 001400 and later), which
 * are written for people. Postgres raises 22023 for internal reasons too, so only these are passed on (security audit,
 * 5 Dec 2026): anything else becomes a generic sentence and never shows a database message.
 */
const DB_RULE_MESSAGES = [
  /^application not found$/,
  /^unknown hub$/,
  /^this programme takes ages \d{1,2} to \d{1,2}$/,
  /^this application cannot be submitted now$/,
  /^this application can no longer be withdrawn$/,
  /^the enrolment fee is not paid$/,
  /^that programme is not open$/,
  /^say what is needed$/,
  /^role [A-Z_]{2,32} does not fit a [a-z_]{2,32} application$/,
  /^only an approved cadet application can be enrolled$/,
  /^only an approved application$/,
  /^documents still needed: [a-z_]{2,40}(, [a-z_]{2,40}){0,15}$/,
  /^consent is required$/,
  /^choose the child and the programme$/,
  /^cannot move an application from [a-z_]{2,32} to [a-z_]{2,32}$/,
];

export function dbRuleMessage(message: string | undefined): string {
  const text = (message ?? "").trim();
  if (!DB_RULE_MESSAGES.some((rule) => rule.test(text))) return "That step is not possible now.";
  return text.replace(/^[a-z]/, (c) => c.toUpperCase()).replace(/([^.])$/, "$1.");
}

/** Maps a database error to one sentence for the person (never the raw message for permission errors). */
export function friendlyDbError(error: { code?: string; message?: string } | null | undefined): string {
  if (!error) return "Something went wrong. Please try again.";
  switch (error.code) {
    case "42501": return error.message && /confirm your e-mail/i.test(error.message) ? "Confirm your e-mail address first: open the link we sent you." : "Your account cannot do that.";
    case "P0002": return "That application could not be found.";
    case "23505": return "There is already an open application for this. Continue it from your dashboard instead.";
    case "22023": return dbRuleMessage(error.message);
    case "23514": return "One of the answers is outside what we accept. Check the form.";
    default: return "The change was not saved. Please try again.";
  }
}
