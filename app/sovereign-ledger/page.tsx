import type { Metadata } from "next";
import { Headline } from "@/components/film/Headline";
import { Cta, ReelMark } from "@/components/film/Marks";
import { LedgerPillars } from "@/components/sections/ledger/LedgerPillars";
import { ModelFlow } from "@/components/sections/schools/SchoolScenes";
import { ledgerBridge, ledgerHero } from "@/lib/content/ledger";
import { reelNo } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/sovereign-ledger" },
  title: "The Sovereign Ledger",
  description: "How BSAH keeps its record: equine welfare and ISO 11784 studbook identity, cadet progression, arena and safety governance, and the School Board & Partnership Brief, opened with a board access code.",
};

/**
 * Chapter 17 · The Sovereign Ledger (founder's unified directive for Chapters 17 & 18, 30 Nov 2026): the institutional record of
 * accountability, lineage and governance. Title card, the four pillars, the partnership in outline (ModelFlow), and the way to the
 * School Board & Partnership Brief. Copy: lib/content/ledger.ts.
 *
 * No winners or placeholder records, and no revenue-share figures or tuition-share wording in public: the slabs, the host-school vs BSAH
 * obligations and the yield calculator are shown only inside the gated brief at /schools/access (lib/content/board-terms.ts, server only;
 * tests/board-brief.test.mjs).
 */
export default function SovereignLedgerPage() {
  return (
    <>
      <header className="gutter relative pb-[clamp(3rem,7vh,5rem)] pt-[clamp(7rem,14vh,10rem)]">
        <ReelMark n={reelNo("/sovereign-ledger")} />
 claude/practical-curie-sbo0ds
        <Headline id="ledger-title" as="h1" size="2" animate="mount" className="mt-8 max-w-5xl" inscription={ledgerHero.inscription} voice={ledgerHero.voice} />
        <p className="t-story mt-8 max-w-2xl text-xl leading-relaxed text-sand">{ledgerHero.sub}</p>
        <Headline id="ledger-title" as="h1" size="1" animate="mount" className="mt-8" inscription="The sovereign" voice="ledger." />
        <p className="t-story mt-8 max-w-2xl text-xl leading-relaxed text-sand">
          The academy&rsquo;s roll of honour, and the brief for school boards: your campus builds the arena to BSAH&rsquo;s
          specification, and BSAH commands the standard. The commercial terms, the yield calculator and the draft MOU are in the
          School Board &amp; Partnership Brief, opened with a board access code.
      </p>
 main
        <div className="mt-8 flex flex-wrap gap-4">
          {ledgerHero.ctas.map((c, i) => (
            <Cta key={c.href} href={c.href} variant={i === 0 ? "solid" : undefined}>
              {c.label}
            </Cta>
          ))}
        </div>
        <p className="label mt-8 text-dust">{ledgerHero.note}</p>
      </header>
      <LedgerPillars />
      <ModelFlow />
      <section aria-labelledby="ledger-next-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
        <Headline id="ledger-next-h" inscription={ledgerBridge.inscription} voice={ledgerBridge.voice} size="3" />
        <p className="t-story mt-6 max-w-2xl text-sand">{ledgerBridge.body}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          {ledgerBridge.ctas.map((c, i) => (
            <Cta key={c.href} href={c.href} variant={i === 0 ? "solid" : undefined}>
              {c.label}
            </Cta>
          ))}
        </div>
      </section>
    </>
  );
}
