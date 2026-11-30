import type { Metadata } from "next";
import { Headline } from "@/components/film/Headline";
import { Cta, ReelMark } from "@/components/film/Marks";
import { ModelFlow } from "@/components/sections/schools/SchoolScenes";
import { Podium } from "@/components/sections/tournaments/TournamentScenes";
import { reelNo } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/sovereign-ledger" },
  title: "The Sovereign Ledger",
  description: "The roll of honour and the way into the School Board & Partnership Brief: what the school provides, what BSAH runs, and how a board requests its access code.",
};

/**
 * Chapter 17 · The Sovereign Ledger, BOARD BRIEF (owner's directive, 29 Nov 2026): the institutional roll of honour, the
 * partnership in outline (ModelFlow), and the door to the School Board & Partnership Brief.
 *
 * 29 Nov 2026 (founder's launch directive, confirmed by the owner over the chapters directive): no revenue-share figures in
 * public. The slabs, the host-school vs BSAH obligations and the yield calculator are shown only inside the gated brief at
 * /schools/access (lib/content/board-terms.ts, server only; tests/board-brief.test.mjs).
 */
export default function SovereignLedgerPage() {
  return (
    <>
      <header className="gutter relative pb-[clamp(3rem,7vh,5rem)] pt-[clamp(7rem,14vh,10rem)]">
        <ReelMark n={reelNo("/sovereign-ledger")} />
        <Headline id="ledger-title" as="h1" size="1" animate="mount" className="mt-8" inscription="The sovereign" voice="ledger." />
        <p className="t-story mt-8 max-w-2xl text-xl leading-relaxed text-sand">
          The academy&rsquo;s roll of honour, and the brief for school boards: your campus builds the arena to BSAH&rsquo;s
          specification, and BSAH commands the standard. The commercial terms, the yield calculator and the draft MOU are in the
          School Board &amp; Partnership Brief, opened with a board access code.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Cta href="/schools/access" variant="solid">Open the board brief</Cta>
          <Cta href="/schools/access#request-code">Request a board access code</Cta>
        </div>
        <p className="label mt-8 text-dust">School Board &amp; Partnership Brief · for trustees and principals</p>
      </header>
      <Podium />
      <ModelFlow />
      <section aria-labelledby="ledger-next-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
        <Headline id="ledger-next-h" inscription="Bring the brief" voice="to your board." size="3" />
        <p className="t-story mt-6 max-w-2xl text-sand">
          One access code opens the brief for your board: the revenue-share terms, who provides what, the yield calculator, the
          concept plan and a draft MOU.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Cta href="/schools/access" variant="solid">School Board &amp; Partnership Brief</Cta>
          <Cta href="/contact?gate=audit">Schedule an inaugural showcase</Cta>
          <Cta href="/schools">The Citadel: the campus model</Cta>
        </div>
      </section>
    </>
  );
}
