"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
// Hydration-safe flag: motion's own hook read the media query during hydration, so under reduced motion the client
// rendered plain text over the server's letter rows (React #418) and re-rendered the whole page from scratch.
import { useReducedMotion } from "@/lib/motion/reduced";

/**
 * Letter-roll text (from the supplied "animated menu" component, adapted to this codebase):
 * - `motion/react` instead of `framer-motion` (same API; the project's motion library),
 * - the project's `cn` (clsx + tailwind-merge with BSAH's custom scales) instead of `@/lib/cn`,
 * - driven by `active` so a parent link can trigger it on hover AND keyboard focus,
 * - accessible: screen readers get the text once; the two animated letter rows are hidden from them,
 * - reduced motion: renders plain text with no movement.
 * Styling stays in Tailwind classes on the element; nothing is added to global CSS.
 */
const STAGGER = 0.035;

type Props = {
  children: string;
  className?: string;
  /** Stagger outwards from the middle letter instead of left to right. */
  center?: boolean;
  /** When provided, the parent controls the roll (e.g. hover or focus on a whole link row). */
  active?: boolean;
};

export function AnimatedMenuText({ children, className, center = false, active }: Props) {
  const reduced = useReducedMotion();
  if (reduced) return <span className={cn("relative block", className)}>{children}</span>;

  const letters = children.split("");
  const delay = (i: number) => (center ? STAGGER * Math.abs(i - (letters.length - 1) / 2) : STAGGER * i);
  const controlled = active !== undefined;
  // Each word rolls inside its own clip, so a long title can wrap onto a second line (28 Nov 2026: the Index's longer
  // chapter titles ran into the next column when the whole title was one unbreakable row). Letter delays stay global.
  // Each clip has 0.2em of room below the line so descenders (g, y, p) are not cut; the rows travel 125% so the hidden row
  // stays fully below that room.
  const words: { text: string; start: number }[] = [];
  let at = 0;
  for (const word of children.split(" ")) {
    words.push({ text: word, start: at });
    at += word.length + 1;
  }
  const row = (word: { text: string; start: number }, from: string | number, to: string | number) =>
    word.text.split("").map((l, i) => (
      <motion.span
        key={i}
        className="inline-block"
        variants={{ initial: { y: from }, hovered: { y: to } }}
        transition={{ ease: [0.65, 0, 0.35, 1], duration: 0.45, delay: delay(word.start + i) }}
      >
        {l}
      </motion.span>
    ));

  return (
    <motion.span
      initial="initial"
      animate={controlled ? (active ? "hovered" : "initial") : undefined}
      whileHover={controlled ? undefined : "hovered"}
      className={cn("relative block", className)}
      style={{ lineHeight: 0.98 }}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden className="block">
        {words.map((w, wi) => (
          <span key={wi}>
            {wi > 0 && " "}
            <span className="relative -mb-[0.2em] inline-block overflow-hidden whitespace-nowrap pb-[0.2em] align-bottom">
              <span className="block">{row(w, 0, "-125%")}</span>
              <span className="absolute inset-x-0 top-0 block">{row(w, "125%", 0)}</span>
            </span>
          </span>
        ))}
      </span>
    </motion.span>
  );
}

/** Same component under the name used by the original snippet. */
export { AnimatedMenuText as Component };
