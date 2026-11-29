import type { Metadata } from "next";
import { Headline } from "@/components/film/Headline";
import { Cta, ReelMark } from "@/components/film/Marks";
import { CitadelConfigurator } from "@/components/sections/schools/CitadelConfigurator";
import { ModelFlow } from "@/components/sections/schools/SchoolScenes";
import { Podium } from "@/components/sections/tournaments/TournamentScenes";
import { reelNo } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/sovereign-ledger" },
  title: "The Sovereign Ledger",
  description: "The roll of honour and the School Board & Partnership Brief: the 25% / 30% two-tier yield model, school and BSAH responsibilities, and the interactive yield calculator.",
};

/**
 * Chapter 17 · The Sovereign Ledger, BOARD BRIEF (owner's directive, 29 Nov 2026): the institutional roll of honour, then the
 * School Board & Partnership Brief: who does what (ModelFlow), the two-tier yield calculator (CitadelConfigurator, which left
 * /schools), and the way to a draft MOU.
 */
export default function SovereignLedgerPage() {
  return (
    <>
      <header className="gutter relative pb-[clamp(3rem,7vh,5rem)] pt-[clamp(7rem,14vh,10rem)]">
        <ReelMark n={reelNo("/sovereign-ledger")} />
        <Headline id="ledger-title" as="h1" size="1" animate="mount" className="mt-8" inscription="The sovereign" voice="ledger." />
        <p className="t-story mt-8 max-w-2xl text-xl leading-relaxed text-sand">
          The academy&rsquo;s roll of honour, and the brief for school boards: what the school allocates, what BSAH deploys, and
          what the partnership returns, on the two-tier rule: 25% of the Net Monthly Tuition Pool up to 75 active cadets, 30% from 76.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Cta href="#calculator" variant="solid">Open the yield calculator</Cta>
          <Cta href="/schools/mou">Request a draft MOU</Cta>
        </div>
        <p className="label mt-8 text-dust">School Board &amp; Partnership Brief · for trustees and principals</p>
      </header>
      <Podium />
      <ModelFlow />
      <CitadelConfigurator />
      <section aria-labelledby="ledger-next-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
        <Headline id="ledger-next-h" inscription="Bring the brief" voice="to your board." size="3" />
        <div className="mt-8 flex flex-wrap gap-4">
          <Cta href="/schools/mou" variant="solid">Request a draft MOU</Cta>
          <Cta href="/contact?gate=audit">Schedule an inaugural showcase</Cta>
          <Cta href="/schools">The Citadel: the campus model</Cta>
        </div>
      </section>
    </>
  );
}
