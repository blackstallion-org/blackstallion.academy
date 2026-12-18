import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { Arrow, Label, ReelMark } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import { custodians } from "@/lib/content/custodians";
import { CUSTODIANS_PUBLISHED } from "@/lib/content/custodians-status";
import { nextReel, reelNo } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: custodians.route },
  title: "Marwari Horse Revival",
  description: "The modern preservation of the Marwari warhorse: Thakur Raghuvendra Singh Dundlod, the Indigenous Horse Society of India, and the breeders who kept the line.",
  // Not indexed until the owner has answered the fact-check (lib/content/custodians-status.ts).
  ...(CUSTODIANS_PUBLISHED ? {} : { robots: { index: false, follow: false } }),
};

/** Chapter 01 · The Marwari (the sub-page belongs to /legend; looked up by the chapter, so it holds while the page is unlisted). */
const REEL = reelNo("/legend");

/**
 * /heritage/marwari-revival · Custodians of the Line (chairman's Master Update Document, Dec 2026, §2). A sub-page of Chapter 01.
 * Title card with the owner's studio portrait of a black Marwari (a photograph of the breed, not of a person: no portraits of the
 * custodians are shown), the tribute to Bonnie Sir as a dedicated column on leather, the stewards as a ruled list, and the
 * hand-off. Copy: lib/content/custodians.ts.
 */
export default function CustodiansPage() {
  // Not public until the owner has answered the fact-check (lib/content/custodians-status.ts).
  if (!CUSTODIANS_PUBLISHED) notFound();
  const next = nextReel(REEL);
  return (
    <>
      <ChapterBreadcrumb path={custodians.route} />

      {/* Title card */}
      <section aria-labelledby="custodians-h" className="gutter relative pb-[clamp(4rem,10vh,7rem)] pt-[clamp(6.5rem,13vh,9rem)]">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ReelMark n={REEL} />
            <p className="label mt-8 text-brass">{custodians.eyebrow}</p>
            <Headline id="custodians-h" as="h1" size="1" animate="mount" className="mt-5" inscription={custodians.inscription} voice={custodians.voice} />
            <h2 className="t-story mt-8 max-w-xl text-xl italic leading-snug text-bone">{custodians.title}</h2>
          </div>
          <Reveal as="figure" className="lg:col-span-5">
            <div className="relative aspect-[1663/946] overflow-hidden">
              <FilmImage name="anatomyProfile" grade="none" sizes="(min-width: 1024px) 40vw, 100vw" priority />
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-12">
          {custodians.intro.map((p) => (
            <p key={p.slice(0, 32)} className="t-story text-lg leading-relaxed text-sand">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* The tribute: a dedicated column for Bonnie Sir and the IHSI */}
      <section aria-labelledby="tribute-h" className="tone-dark surface-leather relative py-[clamp(5rem,12vh,9rem)]">
        <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <Reveal className="relative border border-brass/40 px-7 py-9 sm:px-9">
            <div aria-hidden className="pointer-events-none absolute inset-3 border border-brass/20" />
            <p className="label relative text-gold">{custodians.tribute.label}</p>
            <p className="t-voice relative mt-5 text-[clamp(1.8rem,2.6vw,2.5rem)] leading-tight text-bone">{custodians.tribute.name}</p>
            <p className="t-story relative mt-2 text-lg italic text-sand">{custodians.tribute.known}</p>
            <span aria-hidden className="relative mt-7 block h-px w-full bg-gradient-to-r from-transparent via-brass/60 to-transparent" />
            <dl className="relative mt-6 flex flex-col gap-4">
              {custodians.tribute.facts.map((f) => (
                <div key={f.k}>
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-brass">{f.k}</dt>
                  <dd className="mt-1 text-sand">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div>
            <h2 id="tribute-h" className="t-voice text-[clamp(1.6rem,2.4vw,2.3rem)] leading-tight text-bone">
              {custodians.tribute.heading}
            </h2>
            {custodians.tribute.paragraphs.map((p, i) => (
              <Reveal as="p" key={p.slice(0, 32)} delay={0.08 * (i + 1)} className="t-story mt-6 max-w-2xl text-lg leading-relaxed text-sand">
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stewards, royal patronage and breeders */}
      <section aria-labelledby="stewards-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
        <Label>Stewards of the line</Label>
        <h2 id="stewards-h" className="t-voice mt-4 max-w-4xl text-[clamp(1.8rem,3vw,2.8rem)] leading-tight text-bone">
          {custodians.stewards.heading}
        </h2>
        <p className="t-story mt-6 max-w-3xl text-lg leading-relaxed text-sand">{custodians.stewards.lede}</p>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {custodians.stewards.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="border-t border-line pt-6">
              <p className="font-mono text-xs tracking-[0.12em] text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-voice mt-3 text-[clamp(1.35rem,1.9vw,1.75rem)] leading-tight text-bone">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-sand">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Carrying the standard forward, and where to go next */}
      <section aria-labelledby="forward-h" className="relative border-t border-line bg-umber py-[clamp(5rem,12vh,9rem)]">
        <div className="gutter grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="forward-h" className="t-voice text-[clamp(1.8rem,3vw,2.8rem)] leading-tight text-bone">
              {custodians.forward.heading}
            </h2>
            <p className="t-story mt-6 max-w-xl text-lg leading-relaxed text-sand">{custodians.forward.body}</p>
          </div>
          <div className="flex flex-col gap-10">
            <ul className="flex flex-col gap-5">
              {custodians.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group inline-flex min-h-11 items-center gap-3 text-gold hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
                    <span className="t-voice text-xl">{r.label}</span>
                    <Arrow className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <p className="text-sm text-dust">{r.blurb}</p>
                </li>
              ))}
            </ul>
            <Link href={next.href} className="group block border-t border-brass/50 pt-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
              <span className="label text-brass">Next chapter · {String(next.n).padStart(2, "0")}</span>
              <span className="t-inscribe mt-3 block text-lg text-bone">{next.inscription}</span>
              <span className="t-voice block text-[clamp(1.8rem,3vw,2.8rem)] leading-tight text-gold transition-colors group-hover:text-bone">{next.voice}</span>
              <span className="mt-2 block text-sand">{next.title}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
