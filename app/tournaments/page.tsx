import type { Metadata } from "next";
import { preload } from "react-dom";
import { ChapterNote } from "@/components/sections/chapters/ChapterNote";
import { circuitEvents } from "@/lib/content/chapters";
import { asset } from "@/lib/content/asset";
import { CircuitTitle, CouncilCharter, FixtureBoard, Laurels, QualifyingDisciplines, TournamentActionGallery } from "@/components/sections/tournaments/TournamentScenes";
import { PegRun } from "@/components/sections/tournaments/PegRun";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { doctrineLine } from "@/lib/content/doctrine";
import { HubMap } from "@/components/sections/schools/SchoolScenes";

export const metadata: Metadata = {
  alternates: { canonical: "/tournaments" },
  title: "The Circuit",
  description: "The STPCI interscholastic circuit: the School Tent Pegging Council of India, the inaugural qualifying disciplines and fixtures, the Zone 01 hubs, the art of tent pegging and the Governor's Laurels.",
};

/**
 * Chapter 16 · The Circuit (founder's directive, 30 Nov 2026). The page the circuit and its council are introduced on: the medal title
 * card, the council's charter, the inaugural qualifying disciplines, the hubs, the inaugural fixtures, the showcases, the art of the peg,
 * the action archive, the Governor’s Laurels and the closing doctrine. No points, dates or winners are published before the circuit runs.
 *
 * The page scrolls natively (Lenis is not mounted here, components/motion/SmoothScroll.tsx `nativeScrollRoutes`).
 */
export default function TournamentsPage() {
  // The medal is the first thing on the page: fetch the model with the HTML, so the flat seal hands over to it without a pause.
  preload(asset("/models/stpci-medal.glb"), { as: "fetch", crossOrigin: "anonymous" });
  return (
    <>
      <CircuitTitle />
      <CouncilCharter />
      <QualifyingDisciplines />
      {/* The circuit hubs and their map, moved off the home page (owner's blueprint, 28 Nov 2026); the same map serves /schools. */}
      <HubMap />
      <FixtureBoard />
      {/* Chapter 16 (29 Nov 2026): Inaugural Assembly Showcases and Summer Leadership Bootcamps. */}
      <ChapterNote note={circuitEvents} layout="split" />
      <PegRun />
      <TournamentActionGallery />
      <Laurels />
      <ReplayHeadline typeface="condensed" id="tournaments-replay" label={doctrineLine("circuit").label} text={doctrineLine("circuit").line} tone="dark" defaultMode="words" />
    </>
  );
}
