"use client";

import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import { editorialFontVariables } from "@/lib/editorial-type";
import editorialTypeStyles from "@/components/motion/EditorialType.module.css";

const sizes = {
  poster: "text-poster",
  "1": "text-display-1",
  "2": "text-display-2",
  "3": "text-display-3",
} as const;

const voiceColors = {
  gold: "text-gold",
  bone: "text-bone",
  sand: "text-sand",
  blood: "text-blood",
  brass: "text-brass",
} as const;

type HeadlineProps = {
  /** Line 1: wide hairline capitals. */
  inscription: string;
  /** Line 2: heavy lowercase. */
  voice: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "div" | "span";
  size?: keyof typeof sizes;
  voiceColor?: keyof typeof voiceColors;
  /** "mount" above the fold, "inView" elsewhere, "none" when a parent animates it. */
  animate?: "mount" | "inView" | "none";
  delay?: number;
  className?: string;
  inscriptionClassName?: string;
  voiceClassName?: string;
  id?: string;
  /**
   * For a second copy of a page's title shown only at another screen width (as="div"): screen readers still hear a heading of
   * this level, while the page's HTML keeps a single <h1> for search engines (SEO pass, 9 Dec 2026).
   */
  headingLevel?: 1 | 2 | 3;
};

/**
 * The two-voice headline (Blueprint 2.3). One family, two voices:
 * INSCRIPTION (calm, carved) then the war voice (the line that lands).
 * Each line rises out of a mask.
 */
export function Headline({
  inscription,
  voice,
  as = "h2",
  size = "2",
  voiceColor = "gold",
  animate = "inView",
  delay = 0,
  className,
  inscriptionClassName,
  voiceClassName,
  id,
  headingLevel,
}: HeadlineProps) {
  const trigger =
    animate === "none"
      ? {}
      : animate === "mount"
        ? { initial: "hidden", animate: "visible" }
        : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.5 } };

  const line = (i: number) => ({
    hidden: { y: "105%" },
    visible: { y: "0%", transition: { duration: 1.55, ease: ease.citadel, delay: delay + i * 0.22 } },
  });

  const Tag = as;
  const heading = headingLevel ? ({ role: "heading", "aria-level": headingLevel } as const) : {};

  // Title cards ("mount") rise with a CSS animation that starts at first paint instead of after hydration: the same
  // 1.55 s house-curve rise, but the headline no longer waits for the JavaScript bundle (it was the page's Largest
  // Contentful Paint and stayed hidden for several seconds on phones), and it still shows without JavaScript.
  // Reduced motion: no rise (app/globals.css → .headline-rise).
  if (animate === "mount") {
    const rise = (i: number) => ({ "--rise-delay": `${delay + i * 0.22}s` }) as CSSProperties;
    return (
      <Tag id={id} {...heading} className={cn(sizes[size], "headline-motion-font text-balance", editorialFontVariables, editorialTypeStyles.heritage, className)}>
        <span className="block">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className={cn("headline-rise t-inscribe block text-[0.5em] leading-[1.02] text-bone", inscriptionClassName)} style={rise(0)}>
              {inscription}
            </span>
          </span>
          {" "}
          <span className="block overflow-hidden pb-[0.12em]">
            <span className={cn("headline-rise t-voice headline-voice block", voiceColors[voiceColor], voiceClassName)} style={rise(1)}>
              {voice}
            </span>
          </span>
        </span>
      </Tag>
    );
  }

  return (
    <Tag id={id} {...heading} className={cn(sizes[size], "headline-motion-font text-balance", editorialFontVariables, editorialTypeStyles.heritage, className)}>
      <motion.span className="block" {...trigger}>
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span
            variants={animate === "none" ? undefined : line(0)}
            className={cn("t-inscribe block text-[0.5em] leading-[1.02] text-bone", inscriptionClassName)}
          >
            {inscription}
          </motion.span>
        </span>
        {/* a real space so the accessible name reads "inscription voice", not "inscriptionvoice" */}
        {" "}
        <span className="block overflow-hidden pb-[0.12em]">
          <motion.span
            variants={animate === "none" ? undefined : line(1)}
            className={cn("t-voice headline-voice block", voiceColors[voiceColor], voiceClassName)}
          >
            {voice}
          </motion.span>
        </span>
      </motion.span>
    </Tag>
  );
}
