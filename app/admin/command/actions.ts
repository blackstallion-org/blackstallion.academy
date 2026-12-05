"use server";

import type { CommandSnapshot } from "@/lib/admin/command-center";
import { loadCommandCenter } from "@/lib/admin/command-center-server";
import { requireCommandCenter } from "@/lib/auth/command";

/**
 * The Command Center's 60-second refresh. Like every console action it re-checks the caller on the server first (signed
 * out, wrong role or missing second factor: redirected, nothing read), then reads as that user under RLS, in the scope
 * the server worked out (never one sent by the browser).
 */
export async function refreshCommandCenter(): Promise<CommandSnapshot> {
  const { supabase, scope } = await requireCommandCenter();
  return loadCommandCenter(supabase, scope);
}
