import { FilmImage } from "@/components/film/FilmImage";
import { RankMedal } from "@/components/sections/shared/RankMedal";
import { Cta, Label } from "@/components/film/Marks";
import { ranks } from "@/lib/content/curriculum";
import { passport } from "@/lib/content/home";
import { inr, price, welcomeKit } from "@/lib/content/pricing";
import { HomeHeadline as Headline } from "./HomeTypography";

/**
 * §5 The Sovereign Cadet Passport and the four-rank progression (owner's blueprint, 28 Nov 2026). The ranks come from
 * lib/content/curriculum.ts and the kit from lib/content/pricing.ts, so this snapshot never disagrees with /curriculum or
 * /cadets. The passport is an object, so the plate is dark (Blueprint 3.1).
 */
export function HomePassport() {
  return (
    <section id="passport" aria-labelledby="passport-h" className="relative scroll-mt-24 py-[clamp(5rem,12vh,10rem)]">
      <div className="gutter grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Label>{passport.label}</Label>
          <Headline id="passport-h" className="mt-4" inscription={passport.inscription} voice={passport.voice} />
        </div>
        <p data-home-detail className="t-story max-w-md text-sand">{passport.body}</p>
      </div>

      {/* The four ranks, left to right */}
      <div className="gutter mt-14">
      <ol className="grid gap-px border border-line/60 bg-line/60 sm:grid-cols-2 lg:grid-cols-4" aria-label="The four cadet ranks">
        {ranks.map((r) => (
          <li key={r.id} data-home-detail className="flex flex-col bg-night p-6 md:p-7">
            {/* each rank's medal photograph once delivered (owner, 3 Dec 2026; the drawn pins of 1 Dec are withdrawn) */}
            <RankMedal rank={r.id} name={r.name} className="mb-5" />
            <p className="font-mono text-xs tracking-[0.14em] text-gold">LEVEL {r.numeral}</p>
            <h3 className="t-inscribe mt-3 text-[clamp(1.35rem,1.9vw,1.75rem)] tracking-[0.08em] text-bone">{r.name.toUpperCase()}</h3>
            <p className="label mt-2 text-brass">{r.short}</p>
            <p className="t-story mt-4 text-sand">{r.detail}</p>
          </li>
        ))}
      </ol>
      </div>

      {/* The passport and the Welcome Kit */}
      <div className="gutter mt-10">
        <div className="tone-dark surface-leather grid overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* 3 Dec 2026 (owner): the navy passport itself. The file is square with a flat ivory edge, so it is contained, never cropped,
              on a cell of that same ivory (rgb 232 223 205), which makes the picture's edge invisible. */}
          <div className="relative aspect-square md:aspect-auto md:min-h-[26rem]" style={{ backgroundColor: "rgb(232 223 205)" }}>
            <FilmImage name="passportBlue" sizes="(min-width: 768px) 45vw, 92vw" imgClassName="object-contain" />
          </div>
          <div className="p-7 md:p-10">
            <p className="label text-brass">Issued once · {inr(price.kit)} · mandatory</p>
            <h3 className="t-voice mt-3 text-[clamp(1.75rem,2.8vw,2.5rem)] leading-tight text-bone">{passport.kitTitle}</h3>
            <ul className="mt-6 divide-y divide-line/30 border-y border-line/30">
              {welcomeKit.map((item) => (
                <li key={item} className="t-ui flex items-center gap-3 py-3 text-sand">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Cta href={passport.cta.href} variant="solid">
                {passport.cta.label}
              </Cta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
