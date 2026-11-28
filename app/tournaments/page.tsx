import type { Metadata } from "next";
import { CircuitTitle, FixtureBoard, Podium, StandingsLanes, TournamentActionGallery } from "@/components/sections/tournaments/TournamentScenes";
import { PegRun } from "@/components/sections/tournaments/PegRun";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { HubMap } from "@/components/sections/schools/SchoolScenes";

export const metadata: Metadata = {
  alternates: { canonical: "/tournaments" },
  title: "STPCI & Interschool Championships",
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
      <PegRun />
      <TournamentActionGallery />
      <Podium />
      <ReplayHeadline typeface="condensed" id="tournaments-replay" label="The circuit doctrine" text="Victory belongs to the disciplined rein." tone="dark" defaultMode="words" />
    </>
  );
}
