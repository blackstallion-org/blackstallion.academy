import type { Metadata } from "next";
import { CinematicStatueScroll } from "@/components/sections/statue/CinematicStatueScroll";
import { ChapterNote } from "@/components/sections/chapters/ChapterNote";
import { monumentStudy } from "@/lib/content/chapters";

export const metadata: Metadata = {
  alternates: { canonical: "/statue" },
  title: "The 3D Equestrian Monument",
  description: "A cinematic 3D journey through the Rossbändiger equestrian statue, with the seven-point Marwari conformation and horsemanship study.",
};

export default function StatuePage() {
  return (
    <>
      <CinematicStatueScroll editorial />
      {/* Chapter 03 (29 Nov 2026): the way to the seven-point Marwari conformation and horsemanship study. */}
      <ChapterNote note={monumentStudy} layout="split" />
    </>
  );
}
