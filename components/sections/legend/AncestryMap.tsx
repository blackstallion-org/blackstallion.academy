"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { r } from "@/components/film/range";

/**
 * Scene 02 of the Desert Ancestry film (founder's directive, 30 Nov 2026): a parchment chart of the Arabian Sea, drawn in code so
 * every place name is spelled cleanly in the site's serif (the directive asks for "zero garbled AI map text"). Dhow lanes cross the
 * sea from the Arabian coast to Sindh and Gujarat; caravan routes then run up through the Thar to Marwar. The coastline is a
 * simplified equirectangular trace (40–80° E, 10–35° N); no borders are drawn and the routes are indicative.
 *
 * With `progress` (the curtain's pinned scroll) the sea lanes draw during the first half of the frame and the land routes during the
 * second, through `r()`. Without it (reduced motion, or the stacked fallback) every route is drawn in full.
 */
export const W = 1600;
export const H = 900;

/** Land, as simplified coastlines. Arabia on the left; Persia, Makran, Sindh and India's west coast on the right. */
export const ARABIA = "M0,0 L280,0 L320,198 L400,250 L460,342 L560,330 L652,306 L700,360 L740,410 L792,450 L700,560 L560,648 L360,738 L200,799 L60,780 L0,700 Z";
export const NORTH = "M380,0 L400,180 L460,259 L560,268 L652,281 L760,320 L892,356 L1000,362 L1080,365 L1100,396 L1140,432 L1180,470 L1220,511 L1270,500 L1304,486 L1312,497 L1312,576 L1352,702 L1392,796 L1448,900 L1600,900 L1600,0 Z";

const SEA_LANES = ["M760,436 C 860,470 980,440 1084,384", "M800,466 C 940,566 1100,552 1206,476"];
const LAND_ROUTES = ["M1094,376 C 1160,332 1236,300 1318,312", "M1236,462 C 1268,404 1296,360 1318,322", "M560,150 C 760,170 960,240 1090,360"];

/** Labels in viewBox units; rendered as HTML so they stay readable at any size. */
const LABELS: { text: string; x: number; y: number; size: "lg" | "md" | "sm"; italic?: boolean }[] = [
  { text: "Arabia", x: 540, y: 520, size: "lg" },
  { text: "Arabian Sea", x: 960, y: 700, size: "lg", italic: true },
  { text: "Sindh", x: 1050, y: 296, size: "md" },
  { text: "Gujarat", x: 1410, y: 456, size: "md" },
  { text: "Thar", x: 1176, y: 186, size: "md", italic: true },
  { text: "Marwar", x: 1318, y: 252, size: "md" },
];

const DHOWS = [
  { x: 900, y: 452 },
  { x: 1010, y: 548 },
];

function Route({ d, progress, from, to, dashed }: { d: string; progress?: MotionValue<number>; from: number; to: number; dashed?: boolean }) {
  // Hooks are always called; the transform is ignored when there is no progress (full route).
  const fallback = useTransform(() => 1);
  const length = useTransform(progress ?? fallback, progress ? r(from, to) : [0, 1], progress ? [0, 1] : [1, 1]);
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="var(--color-chestnut)"
      strokeWidth={dashed ? 4 : 5}
      strokeLinecap="round"
      strokeDasharray={dashed ? "2 14" : undefined}
      style={{ pathLength: length }}
    />
  );
}

export function AncestryMap({ progress, start = 0, end = 1 }: { progress?: MotionValue<number>; start?: number; end?: number }) {
  const span = end - start;
  const seaFrom = start + span * 0.08;
  const seaTo = start + span * 0.5;
  const landTo = start + span * 0.88;
  return (
    <div className="parchment absolute inset-0 overflow-hidden border-0 shadow-none">
      {/* On phones the chart is drawn wider than the screen and shifted so the Arabian Sea, Sindh, Gujarat and Marwar fill it. */}
      <div className="absolute inset-x-0 top-[clamp(5.5rem,12vh,8rem)] mx-auto aspect-[16/9] w-full max-w-[min(100vw,calc(62svh*16/9))] max-sm:right-auto max-sm:left-[-66vw] max-sm:mx-0 max-sm:w-[170vw] max-sm:max-w-none">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width={W} height={H} fill="color-mix(in srgb, var(--color-chestnut) 18%, var(--color-parchment))" />
          <path d={ARABIA} fill="var(--color-parchment)" stroke="color-mix(in srgb, var(--color-ink) 55%, transparent)" strokeWidth={2} />
          <path d={NORTH} fill="var(--color-parchment)" stroke="color-mix(in srgb, var(--color-ink) 55%, transparent)" strokeWidth={2} />
          {SEA_LANES.map((d) => (
            <Route key={d} d={d} progress={progress} from={seaFrom} to={seaTo} />
          ))}
          {LAND_ROUTES.map((d, i) => (
            <Route key={d} d={d} progress={progress} from={seaTo} to={landTo} dashed={i === 2 ? false : true} />
          ))}
          {DHOWS.map((p) => (
            <g key={p.x} transform={`translate(${p.x} ${p.y})`} fill="var(--color-leather)">
              <path d="M-26,8 Q0,22 26,8 Z" />
              <path d="M-2,6 L-2,-34 L22,4 Z" opacity={0.85} />
            </g>
          ))}
          <circle cx={1318} cy={316} r={11} fill="var(--color-chestnut)" />
          <circle cx={1318} cy={316} r={22} fill="none" stroke="var(--color-chestnut)" strokeWidth={2} />
        </svg>
        {LABELS.map((l) => (
          <span
            key={l.text}
            aria-hidden
            className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap ${l.italic ? "t-voice" : "t-inscribe"} ${
              l.size === "lg" ? "text-[clamp(0.95rem,1.8vw,1.6rem)]" : l.size === "md" ? "text-[clamp(0.8rem,1.3vw,1.15rem)]" : "text-[0.75rem]"
            } text-[color:var(--color-ink)]`}
            style={{ left: `${(l.x / W) * 100}%`, top: `${(l.y / H) * 100}%` }}
          >
            {l.text}
          </span>
        ))}
      </div>
    </div>
  );
}
