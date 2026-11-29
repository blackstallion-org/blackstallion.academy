import type { Metadata } from "next";
import { ChapterNote } from "@/components/sections/chapters/ChapterNote";
import { circuitEvents } from "@/lib/content/chapters";
import { CircuitTitle, FixtureBoard, Podium, StandingsLanes, TournamentActionGallery } from "@/components/sections/tournaments/TournamentScenes";
import { PegRun } from "@/components/sections/tournaments/PegRun";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { HubMap } from "@/components/sections/schools/SchoolScenes";

export const metadata: Metadata = {
  alternates: { canonical: "/tournaments" },
  title: "The Circuit",
  description: "STPCI interscholastic standings, the circuit hubs, the Sovereign Governor's Cup and the art of tent pegging.",
};

export default function TournamentsPage() {
  return (
    <>
      <CircuitTitle />
      <StandingsLanes />
      {/* The circuit hubs and their map, moved off the home page (owner's blueprint, 28 Nov 2026); the same map serves /schools. */}
      <HubMap />
      <FixtureBoard />
      {/* Chapter 16 (29 Nov 2026): Inaugural Assembly Showcases and Summer Leadership Bootcamps. */}
      <ChapterNote note={circuitEvents} layout="split" />
      <PegRun />
      <TournamentActionGallery />
      <Podium />
      <ReplayHeadline typeface="condensed" id="tournaments-replay" label="The circuit doctrine" text="Victory belongs to the disciplined rein." tone="dark" defaultMode="words" />
    </>
  );
}
