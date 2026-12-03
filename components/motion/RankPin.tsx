"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { useReducedMotion } from "@/lib/motion/reduced";
import { ease, inViewOnce } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import type { RankId } from "@/lib/content/curriculum";

/**
 * The cadet rank pin (owner, 1 Dec 2026): one round lapel pin per rank, drawn after the "SOVEREIGN CADET · BSAH" pin in
 * public/images/cadet-uniform-pin.webp. A metal ring carries the words, a dark enamel centre holds a rearing horse in the same
 * metal, and a ribbon below names the rank. The metal follows the rank's insignia (lib/content/curriculum.ts): bronze for
 * Squire, silver for Outrider, gold for Cavalier, brass for Sovereign Cadet.
 *
 * Motion: the pin stamps in once when it scrolls into view (drops from slightly above and turned, settles, a ring pulses out),
 * then a slow band of light crosses it every few seconds. Reduced motion: the pin is simply there, no sweep.
 */

const METALS: Record<RankId, { hi: string; mid: string; lo: string; ink: string }> = {
  squire: { hi: "#EBC09A", mid: "#B97A4A", lo: "#6B3F22", ink: "#2A170C" },
  rider: { hi: "#F5F5F2", mid: "#BFC4C6", lo: "#767B7E", ink: "#24282B" },
  knight: { hi: "#F7E29A", mid: "#D2AA45", lo: "#86621A", ink: "#2B1F08" },
  lancer: { hi: "#E6CD94", mid: "#C9A66B", lo: "#8A6A3E", ink: "#2A1D15" },
};

/** A rearing horse facing right, in a 100 x 100 box (drawn for the pin; reads at 30 px). */
const HORSE =
  "M60 8 L63 13 L66 9 L66 14 C71 17 76 22 79 27 C80 30 78 32 75 31 C72 30 69 27 66 25 C64 26 63 30 64 34 C65 38 67 41 70 42 C74 42 78 44 80 47 C81 49 80 51 78 51 C76 54 75 57 76 60 L78 63 L73 64 C72 61 71 57 73 52 C72 50 70 49 68 49 C69 53 68 57 67 60 L68 64 L63 65 C62 61 63 56 64 51 C61 52 57 55 54 59 C51 63 50 67 51 72 C53 76 55 80 55 85 L57 95 L59 98 L52 98 L51 94 L49 88 L47 92 L48 97 L42 98 L41 93 C40 88 39 85 37 82 C32 81 27 77 26 70 C25 62 29 55 36 51 C43 47 49 41 53 34 C55 27 55 20 57 15 C58 12 59 10 60 8 Z M27 66 C20 68 16 76 14 88 C18 84 21 82 22 90 C25 82 27 76 30 72 Z";

export function RankPin({ rank, name, numeral, delay = 0, className }: { rank: RankId; name: string; numeral: string; delay?: number; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const m = METALS[rank];
  const id = (k: string) => `${k}-${uid}`;
  const pinVariants = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, scale: 1.22, rotate: -10, y: -10 },
        visible: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { duration: 0.85, ease: ease.citadel, delay } },
      };

  return (
    <motion.div
      className={cn("relative inline-grid h-32 w-[7.25rem] place-items-center", className)}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
    >
      {/* the ring that pulses out as the pin lands */}
      {!reduced && (
        <motion.span
          aria-hidden
          className="absolute left-1/2 top-[44%] h-[6.1rem] w-[6.1rem] -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{ borderColor: m.mid }}
          variants={{
            hidden: { opacity: 0, scale: 1 },
            visible: { opacity: [0, 0.7, 0], scale: [0.9, 1, 1.4], transition: { duration: 1.2, ease: ease.citadel, delay: delay + 0.45 } },
          }}
        />
      )}
      <motion.svg
        viewBox="0 0 120 132"
        className="relative h-full w-full drop-shadow-[0_5px_10px_rgb(0_0_0/0.45)]"
        role="img"
        aria-label={`${name} rank pin, level ${numeral}`}
        variants={pinVariants}
      >
        <defs>
          <radialGradient id={id("metal")} cx="38%" cy="30%" r="80%">
            <stop offset="0%" stopColor={m.hi} />
            <stop offset="55%" stopColor={m.mid} />
            <stop offset="100%" stopColor={m.lo} />
          </radialGradient>
          <linearGradient id={id("ribbon")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={m.hi} />
            <stop offset="100%" stopColor={m.lo} />
          </linearGradient>
          <linearGradient id={id("sheen")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <path id={id("top")} d="M17 58 A43 43 0 0 1 103 58" />
          <path id={id("bottom")} d="M21 58 A39 39 0 0 0 99 58" />
          <clipPath id={id("clip")}>
            <circle cx="60" cy="58" r="52" />
            <path d="M14 106 L106 106 L100 118 L106 128 L14 128 L20 118 Z" />
          </clipPath>
        </defs>

        {/* ribbon with the rank's name */}
        <path d="M14 106 L106 106 L100 117 L106 128 L14 128 L20 117 Z" fill={`url(#${id("ribbon")})`} />
        <path d="M14 106 L106 106 L100 117 L106 128 L14 128 L20 117 Z" fill="none" stroke={m.ink} strokeOpacity="0.45" strokeWidth="0.8" />
        <text x="60" y="121" textAnchor="middle" fontSize="9" letterSpacing="1.4" fill={m.ink} fillOpacity="0.9" className="t-inscribe" {...(name.length > 9 ? { textLength: 74, lengthAdjust: "spacingAndGlyphs" } : {})}>
          {name.toUpperCase()}
        </text>

        {/* the round pin */}
        <circle cx="60" cy="58" r="52" fill={`url(#${id("metal")})`} />
        <circle cx="60" cy="58" r="49.5" fill="none" stroke={m.ink} strokeOpacity="0.5" strokeWidth="0.9" />
        <circle cx="60" cy="58" r="32" fill="#1B1714" />
        <circle cx="60" cy="58" r="32" fill="none" stroke={m.lo} strokeWidth="2" />
        <g fill={m.ink} fillOpacity="0.78" className="t-inscribe">
          <text fontSize="10" letterSpacing="1.2" textAnchor="middle" fontWeight="600">
            <textPath href={`#${id("top")}`} startOffset="50%">SOVEREIGN CADET</textPath>
          </text>
          <text fontSize="9" letterSpacing="2" textAnchor="middle" fontWeight="600">
            <textPath href={`#${id("bottom")}`} startOffset="50%" dominantBaseline="hanging">{`BSAH · ${numeral}`}</textPath>
          </text>
        </g>
        {/* the rearing horse, in the pin's metal */}
        <path d={HORSE} transform="translate(35 32) scale(0.5)" fill={`url(#${id("metal")})`} />

        {/* a slow band of light across the metal */}
        {!reduced && (
          <g clipPath={`url(#${id("clip")})`}>
            <rect x="-60" y="0" width="40" height="132" fill={`url(#${id("sheen")})`} className="rank-pin-sheen" style={{ animationDelay: `${1.4 + delay}s` }} />
          </g>
        )}
      </motion.svg>
    </motion.div>
  );
}
