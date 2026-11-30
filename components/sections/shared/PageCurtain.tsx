import { CurtainChapters } from "@/components/motion/fx/CurtainChapters";
import { curtains, type CurtainKey } from "@/lib/content/curtains";

/**
 * One full-screen scroll curtain per page: four photographs that draw up over one another as the reader scrolls (the /parents
 * "morning" curtain). Copy and images live in lib/content/curtains.ts.
 */
export function PageCurtain({ page }: { page: CurtainKey }) {
  const set = curtains[page];
  // /safety: a crossfade with a 1.02 drift (founder's Chapter 10 directive, 29 Nov 2026). /science: the same crossfade, no drift
  // (Act II directive, 29 Nov 2026: smooth step changes). The other pages keep the curtain.
  const film =
    page === "safety" ? ({ transition: "crossfade", drift: true } as const) : page === "science" ? ({ transition: "crossfade" } as const) : {};
  return <CurtainChapters id={`curtain-${page}`} label={set.label} chapters={[...set.chapters]} {...film} />;
}
