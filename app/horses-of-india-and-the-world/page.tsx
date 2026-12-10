import type { Metadata } from "next";
import { ChapterHub } from "@/components/sections/chapters/ChapterHub";
import { TradeRouteMap } from "@/components/sections/chapters/TradeRouteMap";
import { horsesOfIndiaAndTheWorld as page } from "@/lib/content/chapters";

export const metadata: Metadata = {
  alternates: { canonical: page.route },
  title: "Horses of India & the World",
  description: "India's indigenous horse breeds, the Marwari and the Kathiawari, beside the great equestrian traditions of the world, told as illustrated histories.",
};

/** Chapter 06 · Horses of India & The World (owner's directive, 29 Nov 2026): India's cavalry breeds beside the world's traditions. */
export default function HorsesOfIndiaAndTheWorldPage() {
  return (
    <ChapterHub route={page.route} inscription={page.inscription} voice={page.voice} lede={page.lede} stories={page.stories}>
      {/* 1 Dec 2026 (owner): the horse roads into India, an antique chart. */}
      <TradeRouteMap />
      <section aria-labelledby="breeds-h" className="gutter relative pb-[clamp(4rem,9vh,7rem)]">
        <h2 id="breeds-h" className="label text-brass">India&rsquo;s indigenous cavalry breeds</h2>
        <dl className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2">
          {page.breeds.map((b) => (
            <div key={b.name} className="bg-night p-6 md:p-8">
              <dt className="t-voice text-3xl text-bone">{b.name}</dt>
              <dd className="t-story mt-3 text-sand">{b.line}</dd>
            </div>
          ))}
        </dl>
      </section>
    </ChapterHub>
  );
}
