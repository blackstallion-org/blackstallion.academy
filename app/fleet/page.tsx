import type { Metadata } from "next";
import { CareLog, CctvGrid, CoatRegistry, FleetTitle, Registry, StallionGallery } from "@/components/sections/fleet/FleetScenes";
import { BloodlineIndex } from "@/components/sections/fleet/BloodlineIndex";
import { MarwariPortrait } from "@/components/sections/editorial/ReferencePanels";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { CovenantFrames } from "@/components/sections/fleet/CovenantFrames";
import { LightTheStable } from "@/components/sections/fleet/LightTheStable";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";
import { EditorialGallery } from "@/components/film/EditorialGallery";
import { HomeThresholds } from "@/components/sections/home/HomeThresholds";
import { WelfareEthics } from "@/components/sections/fleet/WelfareEthics";

export const metadata: Metadata = {
  alternates: { canonical: "/fleet" },
  title: "The Studbook Registry",
  description: "Twenty-one indigenous Marwari and Kathiawari stallions: microchipped, vet-checked daily and on camera around the clock, with the academy's equine welfare and ethics code.",
};

export default function FleetPage() {
  return (
    <>
      <FleetTitle />
      <MarwariPortrait />
      <EditorialGallery page="fleet" />
      <PageCurtain page="fleet" />
      <Registry />
      <StallionGallery />
      {/* "Five doors, one horse at each": the heritage courtyard photographs, moved here from the home page (28 Nov 2026). */}
      <HomeThresholds />
      <CoatRegistry />

      {/* The covenant: close shots, set in the middle of the page (it opened the page before, as a 3D scene). */}
      <CovenantFrames />

      <BloodlineIndex />
      <LightTheStable />
      <CctvGrid />
      <CareLog />
      <WelfareEthics />
      <ReplayHeadline typeface="elegant" id="fleet-replay" label="Beyond the registry" text="No two horses tell the same story." tone="dark" defaultMode="lines" />
    </>
  );
}
