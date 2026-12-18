import type { Metadata } from "next";
import Image from "next/image";
import { ModelPlate } from "@/components/3d/ModelPlate";
import { Headline } from "@/components/film/Headline";
import { Cta, Label, ReelMark } from "@/components/film/Marks";
import { asset } from "@/lib/content/asset";
import { council } from "@/lib/content/council";
import { reelNo } from "@/lib/content/site";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";
import { AudienceTabs } from "@/components/sections/stpci/AudienceTabs";

export const metadata: Metadata = {
  alternates: { canonical: "/stpci" },
  title: "Tent Pegging Training India · STPCI",
  description: "Tent pegging training in India's schools: the School Tent Pegging Council of India, the royal cavalry sport compared with polo, and the path to the EFI.",
};

/**
 * /stpci · The Council (Act II directive, 29 Nov 2026): the page the council crest opens, from the site footer and from /cadets.
 * A sub-page of Chapter 16 · The Circuit (lib/content/site.ts `subpages`). The council's bronze medal turns slowly on its own
 * (`ModelPlate` "turn"; still under reduced motion, with the flat medal image as the fallback), then what the council does and the
 * federation pathway. Copy: lib/content/council.ts.
 */
export default function CouncilPage() {
  return (
    <>
      <section aria-labelledby="stpci-title" className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 40% 44% at 72% 46%, color-mix(in srgb, var(--color-gold) 16%, transparent), transparent 72%)" }}
        />
        <div className="gutter relative grid min-h-[100svh] items-center gap-10 pb-16 pt-[clamp(6.5rem,13vh,9rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <ReelMark n={reelNo("/stpci")} />
            <Headline id="stpci-title" as="h1" size="1" animate="mount" className="mt-8" inscription={council.inscription} voice={council.voice} />
            <p className="label mt-8 text-brass">
              {council.name} · {council.short}
            </p>
            <p className="t-story mt-4 max-w-xl text-xl leading-relaxed text-sand">{council.intro}</p>
          </div>
          <figure className="justify-self-center">
            <ModelPlate
              src={asset("/models/stpci-medal.glb")}
              label="The School Tent Pegging Council of India's bronze medal, turning slowly"
              mode="turn"
              fill={0.9}
              className="h-[min(56svh,80vw)] w-[min(56svh,80vw)]"
              fallback={<Image src="/brand/stpci-medal.webp" alt="" width={720} height={745} priority className="h-full w-full object-contain" />}
            />
          </figure>
        </div>
      </section>

      {/* The Tent Pegging Revival (chairman's Master Update Document, Dec 2026): the introduction, Polo vs Tent Pegging as a
          two-column comparison ledger, and the three audiences as tabs. Copy: council.revival. */}
      <section aria-labelledby="stpci-revival-h" className="gutter relative border-t border-line py-[clamp(5rem,12vh,9rem)]">
        <Label>{council.revival.label}</Label>
        <Headline id="stpci-revival-h" className="mt-4 max-w-4xl" inscription={council.revival.inscription} voice={council.revival.voice} />
        <div className="mt-10 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-12">
          {council.revival.intro.map((p) => (
            <p key={p.slice(0, 32)} className="t-story text-lg leading-relaxed text-sand">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="stpci-compare-h" className="tone-dark surface-leather relative py-[clamp(5rem,12vh,9rem)]">
        <div className="gutter">
          <Label>{council.revival.compare.label}</Label>
          <Headline id="stpci-compare-h" className="mt-4" inscription={council.revival.compare.inscription} voice={council.revival.compare.voice} />
          <p className="t-story mt-8 max-w-3xl text-lg leading-relaxed text-sand">{council.revival.compare.lede}</p>
          <table className="mt-12 w-full border-collapse text-left">
            <caption className="sr-only">Polo and tent pegging compared</caption>
            <thead>
              <tr className="border-b border-brass/50">
                <th scope="col" className="label w-[18%] py-4 pr-4 align-bottom text-dust">
                  <span className="sr-only">Topic</span>
                </th>
                {council.revival.compare.columns.map((c, i) => (
                  <th key={c} scope="col" className={i === 1 ? "label py-4 pl-4 align-bottom text-gold md:pl-8" : "label py-4 px-4 align-bottom text-sand md:px-8"}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {council.revival.compare.rows.map((r) => (
                <tr key={r.topic} className="border-b border-line align-top">
                  <th scope="row" className="label py-6 pr-4 text-[0.7rem] text-brass">
                    {r.topic}
                  </th>
                  <td className="py-6 px-4 leading-relaxed text-sand md:px-8">{r.polo}</td>
                  <td className="t-story py-6 pl-4 text-lg leading-relaxed text-bone md:pl-8">{r.pegging}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="stpci-audience-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
        <Label>{council.revival.audiences.label}</Label>
        <h2 id="stpci-audience-h" className="sr-only">
          {council.revival.audiences.label}
        </h2>
        <AudienceTabs label={council.revival.audiences.label} blocks={council.revival.audiences.blocks} />
      </section>

      <section aria-labelledby="stpci-duties-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
        <Label>{council.duties.label}</Label>
        <h2 id="stpci-duties-h" className="sr-only">
          {council.duties.label}
        </h2>
        <ol className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-12">
          {council.duties.items.map((d, i) => (
            <li key={d.title}>
              <p className="font-mono text-xs tracking-[0.12em] text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-voice mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight text-bone">{d.title}</h3>
              <p className="mt-4 max-w-[38ch] leading-relaxed text-sand">{d.line}</p>
            </li>
          ))}
        </ol>
      </section>

      <PaintedBackdrop slot="stpci-pathway" id="stpci-pathway" aria-labelledby="stpci-pathway-h" className="relative scroll-mt-24 py-[clamp(5rem,12vh,9rem)]" plainClassName="bg-umber">
        <div className="gutter">
          <Label>{council.pathway.label}</Label>
          <Headline id="stpci-pathway-h" className="mt-4 max-w-4xl" inscription={council.pathway.inscription} voice={council.pathway.voice} />
          <ol className="mt-12 grid gap-8 md:grid-cols-3" aria-label={council.pathway.label}>
            {council.pathway.stages.map((s, i) => (
              <li key={s.n} className="relative border-t-2 border-gold pt-6">
                <p className="font-mono text-xs tracking-[0.12em] text-gold">
                  {s.n}
                  {i < council.pathway.stages.length - 1 && <span aria-hidden className="ml-3 text-brass">→</span>}
                </p>
                <p className="t-voice mt-3 text-2xl text-bone">{s.title}</p>
                <p className="mt-3 max-w-[36ch] leading-relaxed text-sand">{s.line}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-4">
            {council.ctas.map((c, i) => (
              <Cta key={c.href} href={c.href} variant={i === 0 ? "solid" : undefined}>
                {c.label}
              </Cta>
            ))}
          </div>
        </div>
      </PaintedBackdrop>
    </>
  );
}
