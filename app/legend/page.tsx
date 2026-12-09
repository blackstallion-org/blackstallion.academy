import type { Metadata } from "next";
import { MarwariJourney } from "@/components/sections/legend/journey/MarwariJourney";
import { MarwariOrigins } from "@/components/sections/legend/MarwariOrigins";
import { DesertAncestry } from "@/components/sections/legend/DesertAncestry";

export const metadata: Metadata = {
  alternates: { canonical: "/legend" },
  title: "The Marwari Horse",
  description: "Eight hundred years of the Marwari horse: bred by the Rathores in the Thar, nearly lost after 1947, revived. Every cadet at the academy rides one.",
};

/**
 * Reel 01 · The Marwari. Since 16 Nov 2026 it opens on MarwariOrigins (the title on the key painting, the origins film and five
 * fact-checked moments, then the academy's commitment), formerly a plain story poster (14 Nov 2026), then one
 * continuous painted journey in four acts (docs/marwari-scroll/CLAUDE_IMPLEMENTATION_PROMPT.md). The poster is painting 01
 * of the journey (the black Marwari galloping through the Thar), flattened, upscaled and mirrored so the horse gallops in from the right and the title has the quiet desert; replace the file to change it.
 */
export default function LegendPage() {
  return (
    <>
      <MarwariOrigins />
      {/* The Desert Ancestry (founder's directive, 30 Nov 2026): after the origins timeline, before the painted journey. */}
      <DesertAncestry />
      <MarwariJourney afterPoster />
      {/* 17 Nov 2026 (owner): the "Gentle by nature" photograph gallery (mare and foal, nose to nose, an old friend) was removed from this page. */}
    </>
  );
}
