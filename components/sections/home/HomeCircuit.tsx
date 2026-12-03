import Image from "next/image";
import { FilmImage } from "@/components/film/FilmImage";
import { Cta } from "@/components/film/Marks";
import { circuitBand } from "@/lib/content/home";
import { HomeHeadline as Headline } from "./HomeTypography";

/**
 * §6 Interschool competitions and the STPCI / EFI pathway (owner's blueprint, 28 Nov 2026): one spotlight band for
 * cadets and principals alike. The council's seal, the heading, the paragraph, the three stages of the pathway, and the way
 * to the full circuit. The standings tables and hub maps live on /tournaments.
 */
export function HomeCircuit() {
  return (
    <section id="circuit" aria-labelledby="circuit-band-h" className="relative scroll-mt-24 bg-umber py-[clamp(6rem,14vh,11rem)]">
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <div className="flex items-center gap-4">
            <Image src="/brand/stpci-medal.webp" alt="School Tent Pegging Council of India seal" width={720} height={745} className="h-16 w-auto object-contain" />
            <p className="label text-brass">{circuitBand.label}</p>
          </div>
          <Headline id="circuit-band-h" className="mt-6 max-w-4xl" inscription={circuitBand.inscription} voice={circuitBand.voice} />
          <p data-home-detail className="t-story mt-8 max-w-2xl text-lg leading-relaxed text-sand">{circuitBand.body}</p>
          <div className="mt-10">
            <Cta href={circuitBand.cta.href} variant="solid">
              {circuitBand.cta.label}
            </Cta>
          </div>
        </div>
        <div data-home-detail>
          {/* The photograph stands alone; the words sit beside and under it (no text on photographs). */}
          <div className="relative aspect-square overflow-hidden bg-night">
            <FilmImage name="homeCircuitCadet" sizes="(min-width: 1024px) 42vw, 92vw" />
          </div>
          <ol className="mt-8 border-t border-line" aria-label="The competitive pathway">
            {circuitBand.stages.map((stage, i) => (
              <li key={stage} className="flex items-baseline gap-4 border-b border-line py-4">
                <span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-voice text-[clamp(1.2rem,1.8vw,1.6rem)] text-bone">{stage}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
