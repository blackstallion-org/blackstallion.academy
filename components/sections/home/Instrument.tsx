import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { HomeHeadline as Headline } from "./HomeTypography";
import { Cta, Label } from "@/components/film/Marks";
import { SpecimenPlate } from "@/components/sections/anatomy/SpecimenPlate";
import { instrument } from "@/lib/content/home";

/**
 * §3 The Marwari stallion showcase (owner's blueprint, 28 Nov 2026): the homepage's visual centrepiece. Seven points that blend
 * equine biomechanics with horsemanship discipline, on the studio film of a living stallion, and the way into the full-screen
 * anatomy explorer (/anatomy).
 */
export function Instrument() {
  return (
    <section id="stallion" aria-labelledby="instrument-h" className="gutter relative scroll-mt-24 py-[clamp(6rem,14vh,12rem)]">
      <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Label>{instrument.label}</Label>
          <Headline id="instrument-h" className="mt-4" inscription={instrument.inscription} voice={instrument.voice} />
        </div>
        <ScrollRevealText data-home-detail className="max-w-sm text-sand">{instrument.body}</ScrollRevealText>
      </div>
      <SpecimenPlate only={instrument.points} />
      <div className="mt-12">
        <Cta href={instrument.cta.href} variant="solid">{instrument.cta.label}</Cta>
      </div>
    </section>
  );
}
