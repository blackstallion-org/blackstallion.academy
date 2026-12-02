import { Label } from "@/components/film/Marks";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";
import { difference } from "@/lib/content/home";
import { HomeHeadline as Headline } from "./HomeTypography";

/**
 * §2 The BSAH difference (owner's blueprint, 28 Nov 2026): directly under the hero, three columns that say why BSAH is a
 * syllabus-driven institution rather than a weekend riding club. One rule per column. 1 Dec 2026 (owner): a painted backdrop
 * once its picture is delivered (lib/content/backdrops.ts `home-difference`).
 */
export function HomeDifference() {
  return (
    <PaintedBackdrop slot="home-difference" id="difference" tabIndex={-1} aria-labelledby="difference-h" className="gutter relative scroll-mt-24 outline-none py-[clamp(5rem,12vh,10rem)]">
      <Label>{difference.label}</Label>
      <Headline id="difference-h" className="mt-4 max-w-5xl" inscription={difference.inscription} voice={difference.voice} />
      <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        {difference.columns.map((c) => (
          <li key={c.n} data-home-detail className="border-t border-brass/60 pt-6">
            <p className="font-mono text-xs tracking-[0.14em] text-gold">{c.n}</p>
            <h3 className="t-voice mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight text-bone">{c.title}</h3>
            <p className="t-story mt-4 max-w-[38ch] text-lg leading-relaxed text-sand">{c.text}</p>
          </li>
        ))}
      </ol>
    </PaintedBackdrop>
  );
}
