import { UniformCollection } from "@/components/sections/cadets/UniformCollection";
import { UniformGallery } from "@/components/sections/cadets/UniformGallery";
import { UniformViewer } from "@/components/sections/cadets/UniformViewer";
import { TrainerUniformGallery } from "@/components/sections/campaign/CampaignSections";
import type { Metadata } from "next";
import { CadetsTitle, CadetDrillShowcase, CreedCard, DayClock, MilestoneReels, PassportObject, Spotlights, UniformSpec } from "@/components/sections/cadets/CadetScenes";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";

export const metadata: Metadata = {
  alternates: { canonical: "/cadets" },
  title: "The Sovereign Passport & Welcome Kit",
  description: "Cadet spotlights, the Sovereign Passport, a cadet's day, the creed and ten-second milestone reels.",
};

export default function CadetsPage() {
  return (
    <>
      <CadetsTitle />
      <PageCurtain page="cadets" />
      <CadetDrillShowcase />
      <PassportObject />
      <UniformSpec />
      <UniformCollection />
      <UniformGallery />
      <UniformViewer />
      {/* 14 Nov 2026: the proposed instructor uniform, same editorial series as the cadets' (AI illustrations). */}
      <TrainerUniformGallery />
      <Spotlights />
      <DayClock />
      <CreedCard />
      <MilestoneReels />
      <ReplayHeadline typeface="western" id="cadets-replay" label="The first lesson, remembered" text="Confidence begins with a quiet hello." tone="dark" defaultMode="lines" />
    </>
  );
}
