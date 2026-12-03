import { Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";

/**
 * /about, the six truths (owner, 14 Nov 2026): a quiet numbered list, in place of the poster-size italic paragraph that lit up word
 * by word. Small numerals, body-size serif, hairline rules. 2 Dec 2026 (owner): the photograph beside it (the cadet and the bay
 * Marwari forehead to forehead) is gone; the list runs on its own, a little larger.
 */
export function Truths({ lines, label }: { lines: string[]; label: string }) {
  return (
    <section aria-labelledby="truths-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
      <div className="max-w-3xl">
        <Label>{label}</Label>
        <h2 id="truths-h" className="sr-only">
          {label}
        </h2>
        <ol className="mt-8 border-t border-line">
          {lines.map((line, i) => (
            <Reveal as="li" key={line} delay={i * 0.05} className="grid grid-cols-[2.75rem_1fr] items-baseline gap-4 border-b border-line py-5">
              <span className="font-mono text-xs tracking-[0.12em] text-brass">{String(i + 1).padStart(2, "0")}</span>
              <span className="t-story text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug text-bone">{line}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
