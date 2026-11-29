import { Headline } from "@/components/film/Headline";
import { Cta, Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import type { ChapterNoteContent } from "@/lib/content/chapters";

/** A short scene added by the 29 Nov 2026 chapters directive: words only, numbered items under hairlines, one link. */
export function ChapterNote({ note }: { note: ChapterNoteContent }) {
  return (
    <section id={note.id} aria-labelledby={`${note.id}-h`} className="gutter relative scroll-mt-24 py-[clamp(5rem,12vh,9rem)]">
      <Label>{note.label}</Label>
      <Headline id={`${note.id}-h`} className="mt-4" inscription={note.inscription} voice={note.voice} />
      <p className="t-story mt-6 max-w-2xl text-lg leading-relaxed text-sand">{note.body}</p>
      <ol className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
        {note.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.08}>
            <p className="font-mono text-xs tracking-[0.14em] text-gold">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="t-voice mt-3 text-2xl leading-tight text-bone">{item.title}</h3>
            <p className="mt-3 max-w-[38ch] text-sand">{item.line}</p>
          </Reveal>
        ))}
      </ol>
      {note.cta && (
        <div className="mt-12">
          <Cta href={note.cta.href} variant="solid">{note.cta.label}</Cta>
        </div>
      )}
    </section>
  );
}
