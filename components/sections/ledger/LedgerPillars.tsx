import Link from "next/link";
import { Headline } from "@/components/film/Headline";
import { Arrow, Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { ledgerPillars } from "@/lib/content/ledger";

/**
 * Chapter 17 · The four pillars of the Sovereign Ledger (founder's directive, 30 Nov 2026). Laid out as a ruled register: each pillar is
 * one entry, its number and name in the left margin, the record it keeps across the page, like a line in a studbook.
 */
export function LedgerPillars() {
  return (
    <section id="pillars" aria-labelledby="pillars-h" className="relative scroll-mt-24 bg-umber py-[clamp(5rem,12vh,9rem)]">
      <div className="gutter">
        <Label>{ledgerPillars.label}</Label>
        <Headline id="pillars-h" className="mt-4" inscription={ledgerPillars.inscription} voice={ledgerPillars.voice} />
        <ol className="mt-12 border-t-2 border-gold">
          {ledgerPillars.items.map((p, i) => (
            <Reveal
              as="li"
              key={p.n}
              delay={i * 0.06}
              className="grid gap-3 border-b border-line py-8 md:grid-cols-[4.5rem_minmax(0,0.42fr)_minmax(0,1fr)] md:gap-8 md:py-10"
            >
              <span aria-hidden className="font-mono text-sm tracking-[0.14em] text-gold">{p.n}</span>
              <h3 className="t-voice text-[clamp(1.5rem,2.2vw,2rem)] leading-tight text-bone">
                <span className="sr-only">{p.n} · </span>
                {p.title}
              </h3>
              <div>
                <p className="t-story max-w-[62ch] text-lg leading-relaxed text-sand">{p.line}</p>
                {"href" in p && (
                  <Link
                    href={p.href}
                    className="label mt-5 inline-flex min-h-11 items-center gap-3 text-gold hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    Open the board brief <Arrow />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
