import { connection } from "next/server";
import { requireCommandCenter } from "@/lib/auth/command";
import { loadCommandCenter } from "@/lib/admin/command-center-server";
import { AdminShell } from "../AdminShell";
import { refreshCommandCenter } from "./actions";
import { CommandCenter } from "./CommandCenter";

/**
 * The Command Center (FR-015; owner request 5 Dec 2026): every operation on one screen. The owner and console staff see
 * every hub; a hub administrator sees their own hub. Rendered whole per request like every console page; the open page
 * then refreshes itself every 60 seconds through refreshCommandCenter (which re-checks the caller on the server).
 */
export default async function CommandCenterPage() {
  await connection();
  const { supabase, profile, scope } = await requireCommandCenter();
  const initial = await loadCommandCenter(supabase, scope);
  return (
    <AdminShell name={profile.display_name} current="command" hubOnly={scope.kind === "hub"}>
      <CommandCenter initial={initial} refresh={refreshCommandCenter} />
    </AdminShell>
  );
}
