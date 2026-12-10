import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import type { Metadata } from "next";
import { AlexanderExhibition } from "@/components/sections/story/AlexanderExhibition";
import { alexander } from "@/lib/content/history/alexander";
import { exhibition, rooms } from "@/lib/content/history/alexander-exhibition";
import { reelNo } from "@/lib/content/site";
import { CovenantBlock } from "@/components/history-scroll/CovenantBlock";
import { covenants } from "@/lib/content/history/covenants";

/** Chapter 05 · Icons of Valour (since 29 Nov 2026): Alexander and Bucephalus as a twelve-room mosaic exhibition. */
export const metadata: Metadata = {
  alternates: { canonical: exhibition.route },
  title: "Alexander & Bucephalus",
  description: "Alexander the Great and his horse Bucephalus in twelve mosaic rooms, from Macedon to the city named for the horse on the Hydaspes, told from Plutarch.",
};

export default function Page() {
  return (
    <>
      <ChapterBreadcrumb path="/story/alexander-bucephalus" />
      <AlexanderExhibition
        reel={{ n: reelNo("/story/alexander-bucephalus"), act: "legend" }}
        intro={exhibition}
        rooms={rooms}
        related={alexander.related}
        covenant={<CovenantBlock covenant={covenants.alexander} id="alexander-covenant" tone="film" />}
      />
    </>
  );
}
