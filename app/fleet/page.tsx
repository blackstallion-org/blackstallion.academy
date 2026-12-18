import type { Metadata } from "next";
import { CareLog, CctvGrid, CoatRegistry, FleetTitle, Registry, StallionGallery } from "@/components/sections/fleet/FleetScenes";
import { BloodlineIndex } from "@/components/sections/fleet/BloodlineIndex";
import { MarwariPortrait } from "@/components/sections/editorial/ReferencePanels";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { CovenantFrames } from "@/components/sections/fleet/CovenantFrames";
import { LightTheStable } from "@/components/sections/fleet/LightTheStable";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";
import { EditorialGallery } from "@/components/film/EditorialGallery";
import { WelfareEthics } from "@/components/sections/fleet/WelfareEthics";

export const metadata: Metadata = {
  alternates: { canonical: "/fleet" },
  title: "Marwari Horse Riding Academy",
  description: "A Marwari horse riding academy: our indigenous Marwari and Kathiawari horses, microchipped, checked by a vet every day and cared for under a welfare code.",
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
