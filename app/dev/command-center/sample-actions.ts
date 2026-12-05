"use server";

import type { CommandSnapshot } from "@/lib/admin/command-center";
import { sampleCommand } from "@/lib/admin/command-center-sample";

/** Development only: stands in for refreshCommandCenter in the preview (SAMPLE data). It does not exist in production. */
export async function refreshCommandSample(scope: "all" | "hub", connected: boolean): Promise<CommandSnapshot> {
  if (process.env.NODE_ENV === "production") throw new Error("Not found");
  return sampleCommand(Date.now(), { scope, connected });
}
