import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { FilmImage } from "@/components/film/FilmImage";
import { sixStall } from "@/lib/content/schools";

/**
 * §3 · The Standard 6-Stall Citadel (founder's Chapter 13 directive, part 03, 29 Nov 2026). It replaces the three pavilion tabs
 * (Standard Hub, Signature Hub, Royal Pavilion) and the 1.5–3 acre layouts on the public page: one blueprint, two arena options
 * drawn to the same scale, the stable block that comes with either, and the owner's indicative civil estimate.
 * Archetype: the drawing-board spread (two measured plans side by side, then the schedule of rooms on a plate). Signature: the
 * square and the circle, drawn at one scale, so a board sees at a glance how the round pen fits a tighter plot.
 */
export function SixStallCitadel() {
  return (
    <section id="six-stall" aria-labelledby="six-stall-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <Label>The blueprint</Label>
      <Headline id="six-stall-h" className="mt-4" inscription={sixStall.inscription} voice={sixStall.voice} />
      <Reveal as="p" className="t-story mt-8 max-w-3xl text-sand">
        {sixStall.intro}
      </Reveal>

      <div className="mt-16 grid gap-px bg-line md:grid-cols-2">
        {sixStall.options.map((o, i) => (
          <Reveal key={o.id} delay={i * 0.12} amount={0.12} className="flex min-w-0 flex-col bg-night p-6 md:p-10">
            <p className="label text-brass">
              {o.label} · <span className="font-mono tracking-normal">{o.area}</span>
            </p>
            <h3 className="t-voice mt-3 text-2xl text-bone md:text-3xl">{o.title}</h3>
            <p className="label mt-2 text-gold">{o.sub}</p>
            <ArenaPlan shape={o.id} className="mx-auto mt-8 w-full max-w-[18rem]" />
            <p className="t-story mt-8 italic text-bone">&ldquo;{o.quote}&rdquo;</p>
            <p className="mt-3 text-sand">{o.body}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-stretch">
        <Reveal amount={0.12} className="plate min-w-0 p-6 md:p-10">
          <h3 className="t-voice text-2xl text-bone">{sixStall.infrastructureTitle}</h3>
          <ul className="mt-6 flex flex-col border-t border-line">
            {sixStall.infrastructure.map((r) => (
              <li key={r.title} className="border-b border-line py-5">
                <p className="label text-gold normal-case tracking-[0.04em]">{r.title}</p>
                <p className="mt-1.5 text-sand">{r.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 border-l-2 border-gold pl-5">
            <p className="label text-brass">{sixStall.estimate.title}</p>
            <p className="t-voice mt-2 text-3xl text-gold">{sixStall.estimate.figure}</p>
            <p className="t-ui mt-2 text-sm text-dust">({sixStall.estimate.note})</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} as="figure" className="relative min-h-[22rem] overflow-hidden border border-line">
          <FilmImage name="schoolStables" grade="film" sizes="(min-width: 1024px) 40vw, 100vw" />
          <figcaption className="sr-only">A stone and timber stable block on a school campus (illustration).</figcaption>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * The two arenas at one scale: 4 SVG units to the foot (60 ft = 240 units). Lines are the brass rule, the footing a light gold wash;
 * the dimension labels are mono, as on a drawing. Decorative: the same facts are in the text beside it.
 */
function ArenaPlan({ shape, className }: { shape: "square" | "round"; className?: string }) {
  const ink = "var(--color-brass)";
  const accent = "var(--color-gold)";
  const wash = "color-mix(in oklab, var(--color-gold) 9%, transparent)";
  return (
    <svg aria-hidden viewBox="0 0 320 320" className={className} fill="none">
      {/* footing */}
      {shape === "square" ? (
        <rect x="40" y="40" width="240" height="240" fill={wash} stroke={ink} strokeWidth="2" />
      ) : (
        <circle cx="160" cy="160" r="120" fill={wash} stroke={ink} strokeWidth="2" />
      )}
      {/* the 4.5-ft rail, drawn just inside */}
      {shape === "square" ? (
        <rect x="47" y="47" width="226" height="226" stroke={ink} strokeWidth="0.75" strokeDasharray="3 5" />
      ) : (
        <circle cx="160" cy="160" r="113" stroke={ink} strokeWidth="0.75" strokeDasharray="3 5" />
      )}
      {shape === "square" ? (
        <>
          {/* corner geometry: the markers a squad turns on */}
          {[
            [40, 40],
            [280, 40],
            [40, 280],
            [280, 280],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={accent} />
          ))}
          <path d="M70 160 H250 M160 70 V250" stroke={accent} strokeWidth="0.75" strokeDasharray="2 6" />
        </>
      ) : (
        <>
          {/* the lunge line from the centre */}
          <circle cx="160" cy="160" r="4.5" fill={accent} />
          <path d="M160 160 L245 75" stroke={accent} strokeWidth="1" strokeDasharray="2 5" />
          <circle cx="160" cy="160" r="70" stroke={accent} strokeWidth="0.75" strokeDasharray="2 6" />
        </>
      )}
      {/* dimension: width */}
      <g stroke={ink} strokeWidth="1">
        <path d="M40 304 H280 M40 298 V310 M280 298 V310" />
      </g>
      <text x="160" y="300" textAnchor="middle" className="font-mono" fontSize="12" fill="var(--color-dust)">
        {shape === "square" ? "60 ft" : "60 ft Ø"}
      </text>
      {shape === "square" && (
        <>
          <g stroke={ink} strokeWidth="1">
            <path d="M16 40 V280 M10 40 H22 M10 280 H22" />
          </g>
          <text x="10" y="164" className="font-mono" fontSize="12" fill="var(--color-dust)" transform="rotate(-90 10 164)" textAnchor="middle">
            60 ft
          </text>
        </>
      )}
      <text x="160" y="22" textAnchor="middle" className="font-mono" fontSize="11" fill="var(--color-dust)">
        {shape === "square" ? "3,600 sq ft" : "~2,827 sq ft"}
      </text>
    </svg>
  );
}
