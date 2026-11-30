import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { chronicles } from "@/lib/content/chronicles";

/**
 * Horsemanship chronicles (owner's Chapter 15 directive, Part 03, 29 Nov 2026): five documented histories across India's cavalry
 * traditions and the wider world, each with what it teaches a cadet. A ruled list on the page ground, no cards.
 */
export function Chronicles() {
  return (
    <section aria-labelledby="chronicles-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
      <div className="max-w-2xl">
        <Label>{chronicles.label}</Label>
        <Headline id="chronicles-h" className="mt-4" inscription={chronicles.inscription} voice={chronicles.voice} />
        <p className="t-story mt-6 text-lede text-sand">{chronicles.lede}</p>
      </div>
      <ol className="mt-12 border-t border-line">
        {chronicles.items.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 0.06} className="grid gap-4 border-b border-line py-8 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
            <span className="font-mono text-xs text-brass">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="t-voice text-[clamp(1.35rem,1.1rem+0.9vw,1.8rem)] leading-snug text-bone">{c.title}</h3>
              <p className="t-story mt-3 leading-relaxed text-sand">{c.history}</p>
            </div>
            <div className="md:border-l md:border-line md:pl-8">
              <p className="label text-gold">BSAH connection</p>
              <p className="t-story mt-3 italic leading-relaxed text-bone">{c.connection}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
