import type { Metadata } from "next";
import Link from "next/link";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { ComparisonLedger, ScienceTitle } from "@/components/sections/science/ScienceScenes";
import { claims, comparison } from "@/lib/content/science";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";
import { EditorialGallery } from "@/components/film/EditorialGallery";
import { BenefitsList, SaddleQuotes } from "@/components/sections/science/SaddleBenefits";

export const metadata: Metadata = {
  alternates: { canonical: "/science" },
  title: "What Riding Does for a Child",
  description: "What twenty minutes in the saddle asks of a child's brain, spine, muscles and heart, and what horse riding builds in a growing child.",
};

export default function SciencePage() {
  return (
    <>
      <ScienceTitle />
      {/* The 3D horse-and-rider study was removed from this page at the owner's request (10 Nov 2026); it remains on /anatomy. */}
      <section aria-label="The stride laboratory" className="gutter relative py-16 md:py-20">
        <Link href="/stride" className="group flex flex-wrap items-baseline justify-between gap-4 border-y border-line py-8 hover:border-gold">
          <span>
            <span className="label text-brass">The stride laboratory</span>
            <span className="t-voice mt-2 block text-2xl text-bone md:text-3xl">Follow one walk stride, frame by frame.</span>
          </span>
          <span className="label text-gold transition-transform group-hover:translate-x-1">Open /stride →</span>
        </Link>
      </section>
      <PageCurtain page="science" />
      {/* Order per the owner's benefits directive (30 Nov 2026): four frames, twenty minutes, every stride, quotes, benefits. */}
      <ComparisonLedger cols={comparison.cols} rows={comparison.rows} note={comparison.note} carryover={comparison.carryover} />
      <EditorialGallery page="science" />
      <SaddleQuotes />

      {/* §4 · S30 footnote ledger */}
      <section aria-labelledby="claims-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div className="lg:sticky motion-reduce:lg:static lg:top-28 lg:self-start">
            <Label>The honest part</Label>
            <Headline id="claims-h" className="mt-4" inscription="What we can" voice="stand behind." />
            <p className="mt-6 max-w-sm text-sand">Physical strength, a steadier heart and a calmer mind: what time in the saddle builds in a growing child, with the sources behind it.</p>
          </div>
          <ol className="border-t border-line">
            {claims.map((c, i) => (
              <Reveal as="li" key={c.claim} delay={i * 0.04} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[3rem_1fr] sm:gap-6 md:py-8">
                <span className="font-mono pt-1 text-xs text-brass">[{i + 1}]</span>
                <div className="max-w-2xl">
                  <p className="t-voice text-xl leading-snug text-bone md:text-2xl">{c.claim}</p>
                  <p className="t-ui mt-3 text-sm leading-relaxed text-dust">
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noreferrer" className="underline decoration-brass/40 underline-offset-4 hover:text-gold">
                        {c.source}
                      </a>
                    ) : (
                      c.source
                    )}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <BenefitsList />
      </section>

    </>
  );
}
