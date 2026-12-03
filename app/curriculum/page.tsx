import type { Metadata } from "next";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { CodexVault } from "@/components/sections/curriculum/CodexVault";
import { ClockRing, CurriculumTitle, DisciplineActionGallery, DisciplinePanels, Staircase, ThreeStamps } from "@/components/sections/curriculum/CurriculumScenes";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";
import { batches } from "@/lib/content/curriculum";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { EditorialGallery } from "@/components/film/EditorialGallery";

export const metadata: Metadata = {
  alternates: { canonical: "/curriculum" },
  title: "The Matrix · The 4-Level Syllabus",
  description: "Four ranks (Squire, Outrider, Cavalier, Sovereign Cadet), fifteen pillars, a 45-minute military session protocol and batches on your child's own campus: the BSAH curriculum.",
};

export default function CurriculumPage() {
  return (
    <>
      <CurriculumTitle />
      <Staircase />
      <EditorialGallery page="curriculum" />
      <PageCurtain page="curriculum" />
      <CodexVault />
      <ClockRing />

      {/* §4 · S37 timetable board */}
      <section aria-labelledby="batches-h" className="relative py-[clamp(6rem,14vh,12rem)]">
        <div className="gutter relative">
          <Label>Batches</Label>
          <Headline id="batches-h" className="mt-4" inscription="Before school." voice="After school. Weekends." />
          <div tabIndex={0} role="region" aria-label="Curriculum progression table" className="relative mt-10 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">Batch timetable; each campus confirms its own before launch</caption>
              <thead>
                <tr className="border-b border-line">
                  {["Batch", "Time", "Days", "Cadets", "Focus"].map((h) => (
                    <th key={h} scope="col" className="label py-3 pr-6 font-semibold text-dust">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => (
                  <tr key={b.name} className="border-b border-line">
                    <th scope="row" className="t-voice py-5 pr-6 text-xl font-semibold text-bone">
                      {b.name}
                    </th>
                    <td className="font-mono py-5 pr-6 text-gold">{b.time}</td>
                    <td className="t-ui py-5 pr-6 text-sand">{b.days}</td>
                    <td className="t-ui py-5 pr-6 text-sand">{b.who}</td>
                    <td className="t-ui py-5 text-sand">{b.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Reveal>
            <p className="t-ui mt-4 text-sm text-dust">Each campus confirms its own timetable before launch. Batches of 4 to 6 cadets per arena session.</p>
          </Reveal>
        </div>
      </section>

      <ThreeStamps />
      <DisciplineActionGallery />
      <DisciplinePanels />
      <ReplayHeadline typeface="heritage" id="curriculum-replay" label="The warrior trait" text="Every drill maps to a character a leader needs." tone="dark" defaultMode="lines" />
    </>
  );
}
