import Link from "next/link";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { CurtainChapters } from "@/components/motion/fx/CurtainChapters";
import { DitherBackdrop } from "@/components/motion/fx/DitherBackdrop";
import { ditherFor } from "@/lib/content/backdrops";
import { ancestryScenes, desertAncestry as d } from "@/lib/content/desert-ancestry";

/** The four pillars: a three-column ledger (pillar · the Arabian foundation · the Marwari expression), stacked on phones. */
function Pillars() {
  return (
    <div className="mt-16">
      <p className="label text-brass">{d.pillarsLabel}</p>
      <div className="mt-6 hidden grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] gap-6 border-b border-line pb-3 md:grid" aria-hidden>
        <span className="label text-dust">{d.pillarsHead.pillar}</span>
        <span className="label text-dust">{d.pillarsHead.arabian}</span>
        <span className="label text-dust">{d.pillarsHead.marwari}</span>
      </div>
      <ol className="divide-y divide-line border-t border-line md:border-t-0">
        {d.pillars.map((p) => (
          <li key={p.n} className="grid gap-3 py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6">
            <h3 className="t-voice text-2xl text-bone">
              <span className="font-mono mr-3 text-xs not-italic text-gold">{p.n}</span>
              {p.title}
            </h3>
            <p className="text-sand">
              <span className="label mb-1 block text-dust md:hidden">{d.pillarsHead.arabian}</span>
              {p.arabian}
            </p>
            <p className="text-sand">
              <span className="label mb-1 block text-dust md:hidden">{d.pillarsHead.marwari}</span>
              {p.marwari}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Quote({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <blockquote className="t-voice border-y border-gold py-6 text-center text-[clamp(1.4rem,2.4vw,2rem)] leading-snug text-bone">
        &ldquo;{d.quote}&rdquo;
      </blockquote>
    </figure>
  );
}

/**
 * Chapter 01 · The Marwari: The Desert Ancestry (founder's directive, 30 Nov 2026). Narrative, the quote, the four pillars, then the
 * five-scene film on the shared curtain (crossfade + slow drift; scene 02 is the parchment chart drawn in code). Copy and the owner's
 * framing-as-tradition decision: lib/content/desert-ancestry.ts.
 */
/**
 * The Arabian horse beside the narrative (owner, 1 Dec 2026): a rearing Arabian stallion in the shimmering "Portrait art" dither
 * (lib/content/backdrops.ts `desert-ancestry`). No text sits on it. Sticky beside the paragraphs on wide screens (not under reduced
 * motion); above them, wider, on phones. The caption describes the picture actually shown (until the Arabian arrives, the interim
 * Marwari), so a screen reader never names the wrong breed.
 */
function ArabianPanel({ src, focus, alt }: { src: string; focus: string; alt: string }) {
  return (
    <figure className="tone-photo relative isolate aspect-[4/3] overflow-hidden bg-night lg:sticky lg:top-28 lg:aspect-[4/5] lg:self-start motion-reduce:lg:static">
      <DitherBackdrop src={src} recipe="portraitArt" focus={focus} />
      <figcaption className="sr-only">{alt}, drawn in shimmering points of light.</figcaption>
    </figure>
  );
}

export function DesertAncestry() {
  const arabian = ditherFor("desert-ancestry");
  return (
    <>
      <section id={d.id} aria-labelledby="desert-ancestry-h" className="gutter relative scroll-mt-24 py-[clamp(6rem,14vh,12rem)]">
        <Label>{d.eyebrow}</Label>
        <Headline id="desert-ancestry-h" className="mt-4 max-w-5xl" inscription={d.inscription} voice={d.voice} />
        <div className={arabian ? "mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:gap-14" : undefined}>
          {arabian && <ArabianPanel src={arabian.src} focus={arabian.focus} alt={arabian.alt} />}
          <div className={arabian ? "lg:order-first" : undefined}>
            <p className={`t-story max-w-3xl text-xl italic leading-relaxed text-sand ${arabian ? "" : "mt-8"}`}>{d.subtitle}</p>
            <div className="mt-10 grid max-w-3xl gap-6">
              {d.body.map((p) => (
                <p key={p.slice(0, 24)} className="t-story text-lg leading-relaxed text-sand">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
        <Quote className="mx-auto mt-14 max-w-4xl" />
        <p className="t-story mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-sand">{d.bsah}</p>
        <Pillars />
      </section>
      <CurtainChapters id="desert-ancestry-film" label={d.filmLabel} chapters={ancestryScenes} transition="crossfade" drift />
    </>
  );
}

/** The Mandate (/about): the core tribute beside "The Thar — Born of the desert", linking to the full section on /legend. */
export function DesertAncestryTribute() {
  return (
    <section aria-labelledby="desert-ancestry-tribute-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
      <Label>{d.eyebrow}</Label>
      <Headline id="desert-ancestry-tribute-h" size="3" className="mt-4 max-w-4xl" inscription={d.inscription} voice={d.voice} />
      <p className="t-story mt-6 max-w-3xl text-lg italic leading-relaxed text-sand">{d.subtitle}</p>
      <Quote className="mt-12 max-w-4xl" />
      <Pillars />
      <Link href={d.more.href} className="label mt-10 inline-block border-b border-gold pb-1 text-gold hover:text-bone">
        {d.more.label} →
      </Link>
    </section>
  );
}
