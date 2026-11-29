import { Headline } from "@/components/film/Headline";
import { TitleLoopVideo } from "@/components/film/TitleLoopVideo";
import { lore } from "@/lib/content/legend";

/**
 * The storm film on /journal (owner's clip, 29 Nov 2026): a silent, black-and-white interlude between the manifesto and the
 * eight pillars. The film runs full-bleed, fades into the page's ivory ground (no dark sections, owner, 4 Nov 2026), and the
 * words sit beneath it, never over the picture.
 * `TitleLoopVideo` plays it only while it is on screen; under reduced motion or Data Saver the poster still shows instead.
 */
export function StormFilm() {
  const f = lore.film;
  return (
    <section aria-labelledby="storm-h" className="relative pb-[clamp(4rem,9vh,7rem)]">
      <div className="tone-photo relative aspect-video max-h-[86svh] w-full overflow-hidden bg-night">
        <TitleLoopVideo src={f.desktop} phoneSrc={f.mobile} poster={f.poster} />
        {/* soften the film's lower edge into the ground below */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ivory to-transparent" />
      </div>
      <div className="gutter mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-16">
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
