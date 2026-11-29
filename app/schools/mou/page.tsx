import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { readTrusteeSession, TRUSTEE_COOKIE } from "@/lib/security/trustee";
import { mouTerms } from "@/lib/content/board-terms";
import { Cta } from "@/components/film/Marks";
import Link from "next/link";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { MouGenerator } from "@/components/sections/schools/MouGenerator";
import { reelNo } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/schools/mou" },
  title: "Draft MOU",
  description: "Generate a draft memorandum of understanding for a BSAH hub on your campus.",
  // 29 Nov 2026: behind the board access code with the rest of the School Board & Partnership Brief
  robots: { index: false, follow: false },
};

export default function MouPage() {
  return (
    <section aria-labelledby="mou-h" className="gutter relative pb-[clamp(6rem,14vh,12rem)] pt-28 md:pt-32">
      <Link href="/schools" className="label no-print text-sand hover:text-gold">
        ← The Citadel
      </Link>
      <div className="no-print mt-8">
        <Label reel={reelNo("/schools")}>For trustees</Label>
        <Headline id="mou-h" as="h1" size="1" animate="mount" className="mt-4" inscription="Draft the" voice="memorandum." />
        <ScrollRevealText className="t-story mt-6 max-w-2xl text-sand">Type on the left; the draft writes itself on the right. Print it for your board, or send it to us and we&rsquo;ll prepare the full model.</ScrollRevealText>
      </div>
      <div className="mt-14">
        <Suspense fallback={<p role="status" className="text-sand">Checking board access…</p>}>
          <BoardOnly />
        </Suspense>
      </div>
    </section>
  );
}

/** The draft MOU carries the commercial terms, so it opens only with a board access session (the same code as /schools/access). */
async function BoardOnly() {
  await connection();
  // the commercial clauses reach the browser only here, as props in an authorised render (lib/content/board-terms.ts is server only)
  if (readTrusteeSession((await cookies()).get(TRUSTEE_COOKIE)?.value)) return <MouGenerator terms={mouTerms} />;
  return (
    <div className="max-w-2xl border-l border-gold pl-6">
      <p className="text-sand">The draft memorandum carries the partnership terms, so it sits inside the School Board &amp; Partnership Brief. Open the brief with your board access code, or request one.</p>
      <div className="mt-6"><Cta href="/schools/access" variant="solid">School Board &amp; Partnership Brief</Cta></div>
    </div>
  );
}
