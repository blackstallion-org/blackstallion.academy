import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { EditorialScrollSync } from "@/components/motion/EditorialMotion";
import type { Metadata } from "next";
import { EditorialHeadline as Headline } from "@/components/motion/EditorialMotion";
import { Label } from "@/components/film/Marks";
import { EditorialReveal as Reveal } from "@/components/motion/EditorialMotion";
import { EarDial, ScaleBalance, AnatomyTitle } from "@/components/sections/anatomy/AnatomyScenes";
import { SpecimenPlate } from "@/components/sections/anatomy/SpecimenPlate";
import { DualBody, MatrixPlate } from "@/components/sections/anatomy/DualBody";
import { MovementLab } from "@/components/sections/stride/MovementLab";
import { breedStandard, instrumentLessons } from "@/lib/content/anatomy";

export const metadata: Metadata = {
  alternates: { canonical: "/anatomy" },
  title: "Horse Anatomy for Young Riders",
  description: "The Marwari horse, point by point: what its ears, neck, back, flank and hooves teach a young rider about calm, classical horsemanship.",
};

export default function AnatomyPage() {
  return (
    <>
      <EditorialScrollSync />
      <AnatomyTitle />

      {/* §1 · Specimen Plate 02: the seven-point conformation study (29 Nov 2026: the same plate and card as the home page) */}
      {/* `id="study"`: the Monument chapter's "Open the seven-point study" links here (lib/content/chapters.ts). */}
      <section id="study" data-parallax-skip aria-labelledby="plate-h" className="gutter relative scroll-mt-24 py-[clamp(6rem,14vh,12rem)]">
        <Label>Read it four ways</Label>
        <Headline id="plate-h" technique="words" className="mt-4" inscription="Seven points," voice="seven lessons." />
        <ScrollRevealText className="t-story mt-6 max-w-2xl text-sand">
          Choose a point on the plate. Each one shows the horse, what it asks of the rider, what it builds, and what the old stories say.
        </ScrollRevealText>
        <SpecimenPlate className="mt-12" />
      </section>

      {/* Explore the horse and rider together, followed by their movement through a stride. */}
      <DualBody />
      <MovementLab />

      {/* §1c · the brain, spine, muscle and heart plate (the supplied 2D animation, back on this page) */}
      <MatrixPlate />

      {/* §2 · S25 */}
      <ScaleBalance />

      {/* §3 · S26 */}
      <EarDial />

      {/* §4 · S27 spec sheet */}
      <section aria-labelledby="spec-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
        <Label>Breed standard</Label>
        <Headline id="spec-h" className="mt-4" inscription="The" voice="specification." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)]">
          <p className="font-mono max-w-[16rem] text-xs leading-relaxed text-dust">
            Compiled from breed-society standards and Marwar horse literature. Individual horses and lines vary.
          </p>
          <dl className="border-t border-line">
            {breedStandard.map((row, i) => (
              <Reveal key={row.k} delay={i * 0.04} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <dt className="label pt-1 text-dust">{row.k}</dt>
                <dd className="text-lede text-bone">{row.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing strip (owner, 29 Nov 2026): the study handed back to the cadet's character, just above the footer. */}
      <section aria-labelledby="lessons-h" className="tone-dark surface-leather relative py-[clamp(4.5rem,10vh,8rem)]">
        <div className="gutter">
          <h2 id="lessons-h" className="label text-brass">{instrumentLessons.title}</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {instrumentLessons.lessons.map((l, i) => (
              <Reveal as="li" key={l.n} delay={i * 0.08} className="list-none border-t border-line pt-6">
                <p className="font-mono text-xs tracking-[0.14em] text-gold">{l.n}</p>
                <p className="t-voice mt-3 text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)] leading-tight text-bone">{l.name}</p>
                <p className="t-story mt-4 max-w-sm text-sand">{l.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
