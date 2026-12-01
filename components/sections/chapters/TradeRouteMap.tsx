"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useId, useRef } from "react";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { r } from "@/components/film/range";
import { ARABIA, H, NORTH, W } from "@/components/sections/legend/AncestryMap";
import { mapTexture } from "@/lib/content/backdrops";
import { horsesOfIndiaAndTheWorld } from "@/lib/content/chapters";
import { useReducedMotion } from "@/lib/motion/reduced";

const roads = horsesOfIndiaAndTheWorld.roads;

/*
 * Chart geometry: the same equirectangular frame as the Desert Ancestry chart (40–80° E, 10–35° N; x = (lon − 40) · 40,
 * y = (35 − lat) · 36), so both maps agree. Ports and passes are placed from their coordinates: Aden 45.0 E 12.8 N, Muscat
 * 58.6 E 23.6 N, Hormuz 56.3 E 27.1 N, Debal/Thatta 67.9 E 24.7 N, Cambay 72.6 E 22.3 N, Qandahar 65.7 E 31.6 N, Kabul 69.2 E
 * 34.5 N, Jodhpur 73.0 E 26.3 N, Delhi 77.2 E 28.6 N.
 */
const SEA = [
  "M200,780 C 420,700 760,560 1010,520 C 1160,500 1260,480 1304,457", // Aden round Arabia to Cambay (Gujarat)
  "M744,410 C 880,420 1010,400 1116,371", // Muscat to Debal (Sindh)
];
const LAND = [
  "M652,284 C 780,230 920,150 1028,122", // Hormuz through Persia to Qandahar
  "M1168,18 C 1220,90 1300,150 1360,190 C 1420,210 1460,220 1488,230", // Kabul over the passes to Delhi
  "M1028,122 C 1120,190 1220,250 1320,313", // Qandahar down to Marwar
];
const LABELS: { text: string; x: number; y: number; kind: "region" | "place" | "sea" }[] = [
  { text: "Arabia", x: 470, y: 520, kind: "region" },
  { text: "Persia", x: 700, y: 150, kind: "region" },
  { text: "Arabian Sea", x: 960, y: 690, kind: "sea" },
  { text: "Aden", x: 230, y: 830, kind: "place" },
  { text: "Muscat", x: 700, y: 440, kind: "place" },
  { text: "Hormuz", x: 640, y: 255, kind: "place" },
  { text: "Qandahar", x: 1010, y: 95, kind: "place" },
  { text: "Kabul", x: 1250, y: 30, kind: "place" },
  { text: "Sindh", x: 1090, y: 330, kind: "place" },
  { text: "Gujarat", x: 1390, y: 480, kind: "place" },
  { text: "Marwar", x: 1330, y: 350, kind: "place" },
  { text: "Delhi", x: 1500, y: 262, kind: "place" },
];

function Road({ d, progress, from, to, land, reduced }: { d: string; progress: MotionValue<number>; from: number; to: number; land?: boolean; reduced: boolean }) {
  const id = useId().replace(/:/g, "");
  const length = useTransform(progress, r(from, to), [0, 1]);
  const stroke = land ? "var(--color-leather)" : "var(--color-chestnut)";
  if (!land) {
    return <motion.path d={d} fill="none" stroke={stroke} strokeWidth={5} strokeLinecap="round" style={reduced ? undefined : { pathLength: length }} />;
  }
  // Dotted roads keep their dots: the drawing is a mask revealed along the path (pathLength would replace the dash pattern).
  return (
    <>
      {!reduced && (
        <mask id={`road-${id}`} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
          <motion.path d={d} fill="none" stroke="white" strokeWidth={14} strokeLinecap="round" style={{ pathLength: length }} />
        </mask>
      )}
      <path d={d} fill="none" stroke={stroke} strokeWidth={4.5} strokeLinecap="round" strokeDasharray="2 13" mask={reduced ? undefined : `url(#road-${id})`} />
    </>
  );
}

/**
 * A dhow, the boat that carried the horses, sails the first sea road as the chart draws. Its position is written straight to the
 * SVG (no React render per scroll frame) and set once on mount, so a reload part-way down the page shows it where it should be.
 */
function Rider({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  const path = useRef<SVGPathElement>(null);
  const boat = useRef<SVGGElement>(null);
  const total = useRef(0);
  const along = useTransform(progress, r(0.12, 0.5), [0, 1]);
  const place = useCallback((v: number) => {
    const el = path.current;
    const g = boat.current;
    if (!el || !g) return;
    total.current ||= el.getTotalLength();
    const p = el.getPointAtLength(total.current * Math.min(1, Math.max(0, v)));
    g.setAttribute("transform", `translate(${p.x} ${p.y - 6})`);
  }, []);
  useMotionValueEvent(along, "change", (v) => {
    if (!reduced) place(v);
  });
  useEffect(() => place(reduced ? 1 : along.get()), [reduced, along, place]);
  return (
    <>
      <path ref={path} d={SEA[0]} fill="none" stroke="none" />
      <g ref={boat} transform="translate(200 774)" fill="var(--color-leather)">
        <path d="M-30,8 Q0,24 30,8 Z" />
        <path d="M-3,6 L-3,-40 L26,4 Z" opacity={0.85} />
        <path d="M-5,4 L-5,-30 L-24,2 Z" opacity={0.6} />
      </g>
    </>
  );
}

/** A plain compass rose in the corner, as old charts carry. */
function Compass() {
  return (
    <g transform="translate(1480 790)" stroke="color-mix(in srgb, var(--color-ink) 60%, transparent)" fill="none" strokeWidth={2}>
      <circle r={62} />
      <circle r={48} strokeDasharray="3 6" />
      <path d="M0,-70 L10,0 L0,70 L-10,0 Z" fill="color-mix(in srgb, var(--color-chestnut) 55%, transparent)" />
      <path d="M-70,0 L0,10 L70,0 L0,-10 Z" fill="color-mix(in srgb, var(--color-ink) 25%, transparent)" />
    </g>
  );
}

/**
 * Chapter 06 · the horse roads into India (owner, 1 Dec 2026): an antique chart under the hub's title. The sea road draws first,
 * then the mountain road, as the chart scrolls through the viewport (through `r()`); a dhow sails the sea road. Labels are
 * HTML in the site's serif so every name is spelled right. Reduced motion: every road is drawn and the dhow lies at Cambay.
 * The paper is the site's parchment; an aged-paper texture from the Gemini pack lays over it once delivered (backdrops.ts
 * `mapTexture`), carrying no geography, so nothing has to line up.
 */
export function TradeRouteMap() {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  return (
    <section aria-labelledby="roads-h" className="gutter relative pb-[clamp(4rem,9vh,7rem)]">
      <Label>{roads.label}</Label>
      <Headline id="roads-h" className="mt-4 max-w-4xl" inscription={roads.inscription} voice={roads.voice} />
      <p className="t-story mt-6 max-w-3xl text-lg leading-relaxed text-sand">{roads.lede}</p>

      <figure className="mt-12">
        <div ref={frame} className="parchment relative overflow-hidden border border-line">
          <div className="relative aspect-[16/9] w-full">
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
              <rect width={W} height={H} fill="color-mix(in srgb, var(--color-chestnut) 16%, var(--color-parchment))" />
              {/* rhumb lines from the rose */}
              {Array.from({ length: 16 }, (_, i) => (
                <line
                  key={i}
                  x1={1480}
                  y1={790}
                  x2={1480 + Math.cos((i / 16) * Math.PI * 2) * 2200}
                  y2={790 + Math.sin((i / 16) * Math.PI * 2) * 2200}
                  stroke="color-mix(in srgb, var(--color-ink) 12%, transparent)"
                  strokeWidth={1.2}
                />
              ))}
              <path d={ARABIA} fill="var(--color-parchment)" stroke="color-mix(in srgb, var(--color-ink) 60%, transparent)" strokeWidth={2.4} />
              <path d={NORTH} fill="var(--color-parchment)" stroke="color-mix(in srgb, var(--color-ink) 60%, transparent)" strokeWidth={2.4} />
              {SEA.map((d) => (
                <Road key={d} d={d} progress={scrollYProgress} from={0.12} to={0.5} reduced={reduced} />
              ))}
              {LAND.map((d) => (
                <Road key={d} d={d} progress={scrollYProgress} from={0.4} to={0.72} land reduced={reduced} />
              ))}
              {[{ x: 1304, y: 457 }, { x: 1116, y: 371 }, { x: 1320, y: 313 }, { x: 1488, y: 230 }].map((p) => (
                <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={8} fill="var(--color-chestnut)" />
              ))}
              <Rider progress={scrollYProgress} reduced={reduced} />
              <Compass />
            </svg>
            {mapTexture.ready && (
              // eslint-disable-next-line @next/next/no-img-element -- a decorative paper texture laid over the chart
              <img src={mapTexture.src} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-multiply" />
            )}
            {LABELS.map((l) => (
              <span
                key={l.text}
                aria-hidden
                className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[color:var(--color-ink)] ${
                  l.kind === "region"
                    ? "t-inscribe text-[clamp(0.75rem,1.7vw,1.5rem)] tracking-[0.18em]"
                    : l.kind === "sea"
                      ? "t-voice text-[clamp(0.85rem,1.8vw,1.6rem)]"
                      : "t-story text-[clamp(0.7rem,1.1vw,1rem)]"
                }`}
                style={{ left: `${(l.x / W) * 100}%`, top: `${(l.y / H) * 100}%` }}
              >
                {l.text}
              </span>
            ))}
          </div>
        </div>
        <figcaption className="mt-6 grid gap-6 md:grid-cols-3">
          {roads.routes.map((x) => (
            <div key={x.key} className="border-t border-line pt-4">
              <p className="label flex items-center gap-3 text-brass">
                <span
                  aria-hidden
                  className={
                    x.key === "sea"
                      ? "h-[3px] w-8 bg-[var(--color-chestnut)]"
                      : x.key === "land"
                        ? "h-[3px] w-8 bg-[repeating-linear-gradient(90deg,var(--color-leather)_0_3px,transparent_3px_10px)]"
                        : "h-3 w-3 rounded-full bg-[var(--color-chestnut)]"
                  }
                />
                {x.name}
              </p>
              <p className="t-story mt-2 text-sand">{x.line}</p>
            </div>
          ))}
        </figcaption>
        <p className="t-ui mt-4 text-xs text-dust">{roads.note}</p>
      </figure>
    </section>
  );
}
