import Image from "next/image";
import Link from "next/link";
import { Headline } from "@/components/film/Headline";
import { Cta, Label } from "@/components/film/Marks";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";
import { Reveal } from "@/components/film/Reveal";
import type { PaintedId } from "@/lib/content/backdrops";
import type { ChapterNoteContent } from "@/lib/content/chapters";

type Layout = "columns" | "split" | "ledger";

/**
 * A short scene added by the 29 Nov 2026 chapters directive. Three arrangements, so no layout repeats more than twice across the
 * site (Blueprint Part 4): "columns" (items in three columns under the words), "split" (the words left, the items stacked
 * right), "ledger" (items as numbered rows, number and title left, line right).
 */
export function ChapterNote({ note, layout = "columns", painted }: { note: ChapterNoteContent; layout?: Layout; painted?: PaintedId }) {
  const RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";
  const head = (
    <>
      {note.badge ? (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Label>{note.label}</Label>
          <Link href={note.badge.href} className={`group inline-flex items-center gap-3 ${RING}`}>
            <Image src={note.badge.image} alt={note.badge.alt} width={720} height={745} className="h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
            <span className="label text-gold underline decoration-line underline-offset-4 group-hover:text-bone">{note.badge.label} →</span>
          </Link>
        </div>
      ) : (
        <Label>{note.label}</Label>
      )}
      <Headline id={`${note.id}-h`} className="mt-4" inscription={note.inscription} voice={note.voice} />
      <p className="t-story mt-6 max-w-2xl text-lg leading-relaxed text-sand">{note.body}</p>
    </>
  );
  const cta = note.cta && (
    <div className="mt-12">
      <Cta href={note.cta.href} variant="solid">{note.cta.label}</Cta>
    </div>
  );
  const num = (i: number) => <span className="font-mono text-xs tracking-[0.14em] text-gold">{String(i + 1).padStart(2, "0")}</span>;
  const title = (item: ChapterNoteContent["items"][number]) =>
    item.href ? (
      <Link href={item.href} className={`underline decoration-line underline-offset-4 hover:text-gold ${RING}`}>
        {item.title} <span aria-hidden>→</span>
      </Link>
    ) : (
      item.title
    );

  if (layout === "split") {
    return (
      <PaintedBackdrop slot={painted} id={note.id} aria-labelledby={`${note.id}-h`} className="gutter relative scroll-mt-24 py-[clamp(5rem,12vh,9rem)]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>{head}{cta}</div>
          <ol className="border-t border-line">
            {note.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.06} className="border-b border-line py-6">
                {num(i)}
                <h3 className="t-voice mt-2 text-2xl leading-tight text-bone">{title(item)}</h3>
                <p className="mt-2 max-w-[46ch] text-sand">{item.line}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </PaintedBackdrop>
    );
  }
  if (layout === "ledger") {
    return (
      <PaintedBackdrop slot={painted} id={note.id} aria-labelledby={`${note.id}-h`} className="gutter relative scroll-mt-24 py-[clamp(5rem,12vh,9rem)]">
        {head}
        <dl className="mt-12 border-t border-line">
          {note.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06} className="grid gap-2 border-b border-line py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10">
              <dt className="flex items-baseline gap-4">{num(i)}<span className="t-voice text-2xl leading-tight text-bone">{title(item)}</span></dt>
              <dd className="text-sand md:pt-1">{item.line}</dd>
            </Reveal>
          ))}
        </dl>
        {cta}
      </PaintedBackdrop>
    );
  }
  return (
    <PaintedBackdrop slot={painted} id={note.id} aria-labelledby={`${note.id}-h`} className="gutter relative scroll-mt-24 py-[clamp(5rem,12vh,9rem)]">
      {head}
      <ol className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
        {note.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.08}>
            {num(i)}
            <h3 className="t-voice mt-3 text-2xl leading-tight text-bone">{title(item)}</h3>
            <p className="mt-3 max-w-[38ch] text-sand">{item.line}</p>
          </Reveal>
        ))}
      </ol>
      {cta}
    </PaintedBackdrop>
  );
}
