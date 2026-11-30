import { Reveal } from "@/components/film/Reveal";
import { benefits, saddleQuotes } from "@/lib/content/science";

/**
 * Rider, horse and the world: two typographic callouts (owner's benefits directive, 30 Nov 2026).
 * A quiet act-break between the stride gallery and the benefits; no image, the words are the scene.
 */
export function SaddleQuotes() {
  return (
    <section aria-label="Rider, horse and the world" className="tone-dark gutter relative bg-night py-[clamp(6rem,16vh,12rem)]">
      <figure className="mx-auto max-w-5xl text-center">
        <div aria-hidden className="hairline mx-auto mb-12 w-40" />
        <Reveal>
          <blockquote className="t-voice text-[clamp(1.9rem,4.4vw,3.8rem)] leading-[1.12] text-bone text-balance">
            &ldquo;{saddleQuotes.lead}&rdquo;
          </blockquote>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="t-story mx-auto mt-10 max-w-2xl text-xl italic leading-relaxed text-gold md:text-2xl text-balance">
            &ldquo;{saddleQuotes.companion}&rdquo;
          </p>
        </Reveal>
        <div aria-hidden className="hairline mx-auto mt-12 w-40" />
      </figure>
    </section>
  );
}

/** The benefits of horsemanship in four ruled groups, under "What we can stand behind". */
export function BenefitsList() {
  return (
    <div className="mt-[clamp(4rem,10vh,7rem)] grid gap-x-12 gap-y-14 md:grid-cols-2">
      {benefits.map((g, gi) => (
        <section key={g.group} aria-labelledby={`benefit-${gi}`} className="border-t border-brass/60 pt-6">
          <p className="font-mono text-xs tracking-[0.14em] text-gold">{String(gi + 1).padStart(2, "0")}</p>
          <h3 id={`benefit-${gi}`} className="t-voice mt-3 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight text-bone">
            {g.group}
          </h3>
          <ul className="mt-6">
            {g.items.map((it, i) => (
              <Reveal as="li" key={it.t} delay={i * 0.05} className="border-b border-line py-5 last:border-b-0">
                <p className="label text-brass">{it.t}</p>
                <p className="t-story mt-2 max-w-[52ch] leading-relaxed text-sand">{it.d}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
