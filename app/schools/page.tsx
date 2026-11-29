import type { Metadata } from "next";
import { reelNo } from "@/lib/content/site";
import { Headline } from "@/components/film/Headline";
import { Cta, Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { HubMap, ModelFlow, PanIndiaNetwork, SchoolArenaShowcase, SchoolsTitle } from "@/components/sections/schools/SchoolScenes";
import { HomeThresholds } from "@/components/sections/home/HomeThresholds";
import { CampusExperience } from "@/components/sections/schools/campus/CampusExperience";
import { SovereignCouncil } from "@/components/sections/schools/SovereignCouncil";
import { SealedInvitation } from "@/components/sections/schools/SealedInvitation";
import { seals } from "@/lib/content/schools";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";
import { SchoolRingProgramme } from "@/components/sections/campaign/CampaignSections";

export const metadata: Metadata = {
  alternates: { canonical: "/schools" },
  title: "The Citadel",
  description: "A turnkey on-campus equestrian academy: your school allocates the arena, BSAH runs the programme, and your school earns 25% of net base tuition up to 75 active cadets, 30% from 76. The yield calculator, the Pan-India network and a draft MOU.",
};

export default function SchoolsPage() {
  return (
    <>
      <SchoolsTitle />
      <ModelFlow />
      {/* 14 Nov 2026: the riding ring on campus, the programme's main image (AI illustrations of the concept). */}
      <SchoolRingProgramme />
      {/* 29 Nov 2026: the yield calculator moved to Chapter 17 · The Sovereign Ledger (the board brief). */}
      <section aria-labelledby="brief-h" className="gutter relative py-[clamp(4rem,10vh,7rem)]">
        <Label>Board brief</Label>
        <Headline id="brief-h" className="mt-4" inscription="Run the numbers" voice="in the Sovereign Ledger." size="3" />
        <p className="t-story mt-5 max-w-2xl text-sand">25% of the Net Monthly Tuition Pool up to 75 active cadets, 30% from 76, on ₹12,500 base tuition. {`The interactive yield calculator and the roll of honour are in Chapter ${reelNo("/sovereign-ledger")} · The Sovereign Ledger.`}</p>
        <div className="mt-8"><Cta href="/sovereign-ledger#calculator" variant="solid">Open the yield calculator</Cta></div>
      </section>
      <CampusExperience />
      <SchoolArenaShowcase />
      {/* The Five Doors architectural gallery (owner's directive, 29 Nov 2026: part of Chapter 13 · The Citadel). */}
      <HomeThresholds />
      <PageCurtain page="schools" />
      <HubMap />
      <PanIndiaNetwork />
      <SovereignCouncil />
      {/* R28/R29 (2 Nov 2026): the sealed card replaces the presentation box over the night-field photograph */}
      <SealedInvitation />

      {/* §5 · S56 seal row */}
      <section aria-labelledby="seals-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
        <Label>What a hub brings</Label>
        <Headline id="seals-h" className="mt-4" inscription="Prestige," voice="on the national circuit." />
        <ul className="mt-14 grid grid-cols-2 gap-10 lg:grid-cols-4">
          {seals.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="flex flex-col items-center text-center">
              <div className="grid h-28 w-28 place-items-center rounded-full border border-line/50">
                <div className="grid h-22 w-22 place-items-center rounded-full border border-dashed border-gold/60">
                  <span className="t-inscribe text-lg text-gold">{["I", "II", "III", "IV"][i]}</span>
                </div>
              </div>
              <p className="t-voice mt-5 text-xl text-bone">{s.title}</p>
              <p className="mt-1 text-sm text-sand">{s.line}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* §6 · CTA */}
      <section aria-labelledby="board-h" className="gutter relative pb-[clamp(6rem,14vh,12rem)] text-center">
        <Headline id="board-h" size="1" className="mx-auto" inscription="Bring it" voice="to your board." />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Cta href="/schools/mou" variant="solid">
            Request a draft MOU
          </Cta>
          <Cta href="/contact?gate=audit">Schedule an inaugural showcase</Cta>
          <Cta href="/command">The Command</Cta>
        </div>
      </section>

    </>
  );
}
