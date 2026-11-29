import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { readTrusteeSession, TRUSTEE_COOKIE } from "@/lib/security/trustee";
import { AccessForm } from "./AccessForm";
import { lockInstitution } from "./actions";
import { TrusteeProposal } from "./proposal";
import { RequestCode } from "./RequestCode";

export const metadata: Metadata = {
  alternates: { canonical: "/schools/access" }, title: "School Board & Partnership Brief", description: "Authorized school and board access to BSAH's partnership terms.", robots: { index: false, follow: false } };

export default function AccessPage() {
  return <section className="tone-dark gutter min-h-screen bg-night py-32"><Suspense fallback={<p role="status" className="text-sand">Preparing board access…</p>}><InstitutionalAccess /></Suspense></section>;
}

async function InstitutionalAccess() {
  await connection();
  const invite = readTrusteeSession((await cookies()).get(TRUSTEE_COOKIE)?.value);
  // 29 Nov 2026 (founder's directive): the commercial terms are rendered only in this authorised branch, never in the page sent before the code.
  if (!invite) return <><p className="label text-brass">Authorized school / board access</p><h1 className="t-voice mt-5 text-[clamp(2rem,6vw,4.5rem)] leading-tight text-bone">School Board &amp; Partnership Brief</h1><p className="t-story mt-6 max-w-2xl text-sand">The partnership terms, the revenue-share slabs and the yield calculator, for principals, trustees and board members.</p><AccessForm /><RequestCode /></>;
  return <><div className="flex flex-wrap items-start justify-between gap-6"><div><p className="label text-brass">School Board &amp; Partnership Brief · {invite.institution}</p><h1 className="t-voice mt-4 text-[clamp(2rem,5vw,4rem)] text-bone">The partnership terms</h1></div><form action={lockInstitution}><button className="label border border-brass px-5 py-3 text-gold">Lock & sign out</button></form></div><TrusteeProposal institution={invite.institution} /></>;
}
