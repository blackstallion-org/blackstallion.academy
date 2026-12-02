import Image from "next/image";
import Link from "next/link";
import { Headline } from "@/components/film/Headline";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";
import { Reveal } from "@/components/film/Reveal";
import type { PaintedId } from "@/lib/content/backdrops";
import { MarwariFilm } from "@/components/sections/legend/MarwariFilm";
import { HeroFilm } from "@/components/sections/home/HeroFilm";
import { MARWARI_FILM } from "@/lib/content/hero-films";
import { asset } from "@/lib/content/asset";
import { film, origins } from "@/lib/content/marwari-origins";
import { reelNo } from "@/lib/content/site";

const POSTER = asset("/images/story/marwari/poster.webp");
const POSTER_ALT =
  "A Rajasthani-style painting: a black Marwari stallion in an embroidered saddle cloth gallops through deep desert sand under a red sky, a fort on the ridge behind.";

/**
 * /legend · the opening (16 Nov 2026, owner's brief). Three movements, all above the painted journey:
 *  1. the title on the journey's key painting (dark, held by a gradient, the top 120 px clear of the nav);
 *  2. the film, behind a privacy-friendly poster, beside a short note on how the page uses it;
 *  3. five moments in the breed's making, each dated, folklore flagged as folklore, then the academy's closing commitment.
 * Facts and sources: lib/content/marwari-origins.ts.
 */
/** Painted beats (owner, 1 Dec 2026): two of the five, so the timeline keeps a rhythm of light and dark. */
const BEAT_BACKDROP: Record<string, PaintedId | undefined> = { "1193": "legend-1193", "1576": "legend-1576" };

export function MarwariOrigins() {
  return (
    <>
      {/* 1 · Title */}
      <section aria-labelledby="legend-title" className="tone-photo relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-night text-bone">
        <Image src={POSTER} alt={POSTER_ALT} fill priority sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: "48% 45%" }} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/45 to-night/10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/70 via-night/10 to-transparent" />
        <div className="gutter pb-[clamp(3.5rem,10vh,7rem)] pt-32">
          <p className="label text-brass">Chapter {String(reelNo("/legend")).padStart(2, "0")} · {origins.label}</p>
          <Headline id="legend-title" as="h1" size="1" animate="mount" className="mt-5 max-w-[16ch]" inscription={origins.inscription} voice={origins.voice} />
          <p className="t-story mt-6 max-w-xl text-lg leading-relaxed text-sand md:text-xl">{origins.lede}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {/* Two clear modes (owner's directive, 29 Nov 2026, Fix 4): the dated timeline, and the four-act painted chronicle. */}
            <a href="#origins" className="brass-trace label inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-night hover:bg-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              Historical Timeline
            </a>
            <a href="#journey-start" className="brass-trace label inline-flex min-h-11 items-center rounded-full border border-brass/60 px-5 text-bone hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              Illustrated Chronicle
            </a>
            <a href="#origins-film" className="brass-trace label inline-flex min-h-11 items-center rounded-full border border-brass/60 px-5 text-bone hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              Watch the film
            </a>
          </div>
        </div>
      </section>

      {/* 1b · The Marwari film, full width (owner, 1 Dec 2026: moved here from the home page, untrimmed with its own end card) */}
      <HeroFilm film={MARWARI_FILM} />

      {/* 2 · The film */}
      <section id="origins-film" aria-labelledby="film-h" className="gutter relative scroll-mt-24 py-[clamp(5rem,12vh,9rem)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-8">
            <MarwariFilm desktop={film.desktop} mobile={film.mobile} poster={film.poster} posterAlt={film.posterAlt} title={film.title} caption={film.caption} />
          </div>
          <div className="lg:col-span-4">
            <p className="label text-brass">The film</p>
            <h2 id="film-h" className="t-voice mt-3 text-display-3 leading-[1.05] text-bone">
              The Marwar Journey.
            </h2>
            <p className="t-story mt-5 text-lg leading-relaxed text-sand">{origins.filmIntro}</p>
          </div>
        </div>
      </section>

      {/* 3 · Five moments */}
      <section id="origins" aria-labelledby="timeline-h" className="gutter relative scroll-mt-24 pb-[clamp(5rem,12vh,9rem)]">
        <p id="timeline-h" className="label mb-6 text-brass">Historical Timeline · 1193 to today</p>
        <ol className="border-t border-line">
          {origins.beats.map((b, i) => (
            <PaintedBackdrop
              as="li"
              slot={BEAT_BACKDROP[b.when]}
              bleed
              key={b.when}
              className="grid gap-6 border-b border-line py-[clamp(3rem,7vh,5rem)] md:grid-cols-12 md:gap-10"
            >
              <Reveal className="md:col-span-4">
                <p className="t-inscribe text-[clamp(2.4rem,5vw,4.4rem)] leading-none text-brass">{b.when}</p>
                <p className="font-mono mt-4 text-[0.65rem] tracking-[0.16em] text-dust">
                  {String(i + 1).padStart(2, "0")} · {b.tag.toUpperCase()}
                </p>
              </Reveal>
              <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
                <Headline as="h2" size="3" animate="none" inscription={b.inscription} voice={b.voice} />
                <p className="t-story mt-5 max-w-2xl text-lg leading-relaxed text-sand">{b.body}</p>
                {"marks" in b && b.marks && (
                  <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
                    {b.marks.map((m) => (
                      <div key={m.name}>
                        <dt className="label text-brass">{m.name}</dt>
                        <dd className="t-voice mt-2 text-lg leading-snug text-bone">{m.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {"link" in b && b.link && (
                  <Link href={b.link.href} className="label mt-6 inline-flex min-h-11 items-center text-gold underline decoration-brass/40 underline-offset-4 hover:text-bone">
                    {b.link.label} →
                  </Link>
                )}
              </Reveal>
            </PaintedBackdrop>
          ))}
        </ol>
        <p className="t-ui mt-6 max-w-3xl text-xs text-dust">{origins.sources}</p>
      </section>

      {/* Closing: the academy carries it forward */}
      <PaintedBackdrop slot="legend-eight-hundred" aria-labelledby="carry-h" className="relative py-[clamp(6rem,14vh,10rem)]" plainClassName="surface-paper">
        <div className="gutter grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Headline id="carry-h" size="2" inscription={origins.closing.inscription} voice={origins.closing.voice} />
            <p className="t-story mt-6 max-w-xl text-lg leading-relaxed text-sand">{origins.closing.body}</p>
          </div>
          <ol className="lg:col-span-4 lg:col-start-9">
            {origins.closing.commitments.map((c, i) => (
              <li key={c} className="flex items-baseline gap-4 border-t border-line py-4">
                <span className="font-mono text-xs text-brass">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-voice text-xl text-bone">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </PaintedBackdrop>
    </>
  );
}
