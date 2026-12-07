import Link from "next/link";
import { LEGAL_DRAFT, type LegalDocument as LegalDoc } from "@/lib/content/legal";

/**
 * One legal page (terms, refunds, safeguarding), in the same editorial measure as /privacy. Server Component, no motion.
 * The draft banner stays until the owner and a lawyer sign the text off (D9, docs/BUSINESS_LEGAL_REVIEW.md).
 */
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  const titleId = `${doc.href.slice(1)}-title`;
  return (
    <article aria-labelledby={titleId} className="gutter mx-auto max-w-3xl pb-[clamp(6rem,14vh,12rem)] pt-32">
      <p role="note" className="plate label px-5 py-4 leading-relaxed text-gold">
        {LEGAL_DRAFT.banner}
      </p>
      <p className="label mt-10 text-brass">
        {doc.title} · version {LEGAL_DRAFT.version}
      </p>
      <h1 id={titleId} className="t-voice mt-4 text-display-2 text-bone">
        {doc.headline}
      </h1>
      {doc.sections.map((s) => (
        <section key={s.h} className="mt-12">
          <h2 className="t-voice text-2xl text-bone">{s.h}</h2>
          {s.p.map((t) => (
            <p key={t} className="mt-4 leading-relaxed text-sand">
              {t}
            </p>
          ))}
          {s.see ? (
            <p className="mt-4">
              <Link href={s.see.href} className="label text-gold underline-offset-4 hover:text-bone hover:underline">
                {s.see.label} →
              </Link>
            </p>
          ) : null}
        </section>
      ))}
      <p className="mt-16">
        <Link href="/contact" className="label text-gold hover:text-bone">
          ← Back to the gate
        </Link>
      </p>
    </article>
  );
}
