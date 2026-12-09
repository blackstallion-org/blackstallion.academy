import Link from "next/link";
import { LEGAL_DRAFT_DETAIL, LEGAL_DRAFT_NOTICE, type LegalPage } from "@/lib/content/legal";

/**
 * A draft legal page (/terms, /refunds, /safeguarding), laid out like /privacy, with the draft banner under the header's
 * safe zone. The banner stays until counsel signs the page off (see lib/content/legal.ts).
 */
export function LegalDraftPage({ page }: { page: LegalPage }) {
  return (
    <article className="gutter mx-auto max-w-3xl pb-[clamp(6rem,14vh,12rem)] pt-32">
      <div role="note" data-legal-draft className="parchment border border-brass/60 px-5 py-4">
        <p className="label text-gold">{LEGAL_DRAFT_NOTICE}</p>
        <p className="mt-2 text-sm leading-relaxed text-sand">{LEGAL_DRAFT_DETAIL}</p>
      </div>
      <p className="label mt-10 text-brass">{page.eyebrow}</p>
      <h1 className="t-voice mt-4 text-display-2 text-bone">{page.title}</h1>
      {page.sections.map((s) => (
        <section key={s.h} className="mt-12">
          <h2 className="t-voice text-2xl text-bone">{s.h}</h2>
          {s.p.map((t) => (
            <p key={t} className="mt-4 leading-relaxed text-sand">
              {t}
            </p>
          ))}
        </section>
      ))}
      <p className="mt-16 flex flex-wrap gap-x-8 gap-y-4">
        <Link href="/privacy" className="label text-gold hover:text-bone">Privacy notice</Link>
        <Link href="/contact" className="label text-gold hover:text-bone">← Back to the gate</Link>
      </p>
    </article>
  );
}
