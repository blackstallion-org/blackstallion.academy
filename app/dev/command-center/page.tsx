import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AdminShell } from "@/app/admin/AdminShell";
import { CommandCenter } from "@/app/admin/command/CommandCenter";
import { sampleCommandNow } from "@/lib/admin/command-center-sample";
import { refreshCommandSample } from "./sample-actions";

export const instant = false;
export const metadata: Metadata = { title: "Command Center preview (SAMPLE)", robots: { index: false, follow: false }, alternates: { canonical: null } };

/**
 * Development only: the Command Center with invented SAMPLE data, in both scopes (owner: every hub; hub admin: one hub)
 * and with the app's operations connected or not (?scope=hub, ?app=off). 404 in production; outside the /admin guard on
 * purpose, because it holds no real data.
 */
export default async function CommandCenterPreview({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (process.env.NODE_ENV === "production") notFound();
  await connection();
  const sp = await searchParams;
  const scope = sp.scope === "hub" ? "hub" : "all";
  const connected = sp.app !== "off";
  const refresh = refreshCommandSample.bind(null, scope, connected);
  const link = "label py-3 pr-4 text-gold hover:text-bone";
  return (
    <section data-parallax-skip className="console min-h-[100svh]">
      <AdminShell name="Preview" current="command" hubOnly={scope === "hub"}>
        <nav aria-label="Preview options" className="flex flex-wrap gap-x-2">
          <Link className={link} href="/dev/command-center">Owner, app connected</Link>
          <Link className={link} href="/dev/command-center?app=off">Owner, app not connected</Link>
          <Link className={link} href="/dev/command-center?scope=hub">Hub admin</Link>
          <Link className={link} href="/dev/command-center?scope=hub&app=off">Hub admin, app not connected</Link>
        </nav>
        <CommandCenter key={`${scope}-${connected}`} initial={sampleCommandNow({ scope, connected })} refresh={refresh} />
      </AdminShell>
    </section>
  );
}
