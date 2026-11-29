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
  title: "The Citadel · For school boards",
  description: "An equestrian programme on your campus: your school builds the arena and BSAH runs the programme: ex-cavalry training, safety and STPCI/EFI pathways. Three tiers, the Pan-India network and the School Board & Partnership Brief.",
};

export default function SchoolsPage() {
  return (
    <>
      <SchoolsTitle />
      <ModelFlow />
      {/* 14 Nov 2026: the riding ring on campus, the programme's main image (AI illustrations of the concept). */}
      <SchoolRingProgramme />
      {/* 29 Nov 2026: the tuition-return simulator moved into the gated School Board & Partnership Brief (/schools/access). */}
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
          <Cta href="/schools/access" variant="solid">
            School Board & Partnership Brief
          </Cta>
          <Cta href="/contact?gate=audit">Schedule an inaugural showcase</Cta>
          <Cta href="/command">The Command</Cta>
        </div>
      </section>

    </>
  );
}
