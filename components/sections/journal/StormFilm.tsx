import { Headline } from "@/components/film/Headline";
import { StormFilmPlayer } from "@/components/sections/journal/StormFilmPlayer";
import { lore } from "@/lib/content/legend";

/**
 * The storm film on /journal (owner's clip, 29 Nov 2026): a black-and-white interlude between the manifesto and the eight
 * pillars. Since 2 Dec 2026 (owner) it carries its own score (scripts/build-storm-score.py) and runs full-bleed with clean,
 * hard edges: no ivory or black fade. The words sit beneath it, never over the picture.
 * `StormFilmPlayer` plays it only while it is on screen; under reduced motion or Data Saver the poster still shows instead.
 */
export function StormFilm() {
  const f = lore.film;
  return (
    <section aria-labelledby="storm-h" className="relative pb-[clamp(4rem,9vh,7rem)]">
      <StormFilmPlayer src={f.desktop} phoneSrc={f.mobile} poster={f.poster} label="the storm film" />
      <div className="gutter mt-8 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-16">
        <div>
          <p className="label text-brass">{f.label}</p>
          <Headline id="storm-h" className="mt-4" inscription={f.inscription} voice={f.voice} size="3" />
        </div>
        <div>
          <p className="t-story max-w-xl text-lg leading-relaxed text-sand">{f.line}</p>
          <p className="t-ui mt-4 text-xs text-dust">{f.caption}</p>
        </div>
      </div>
    </section>
  );
}
