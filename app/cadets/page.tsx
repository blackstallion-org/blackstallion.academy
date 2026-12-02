import { UniformCollection } from "@/components/sections/cadets/UniformCollection";
import { UniformGallery } from "@/components/sections/cadets/UniformGallery";
import { UniformViewer } from "@/components/sections/cadets/UniformViewer";
import { TrainerUniformGallery } from "@/components/sections/campaign/CampaignSections";
import type { Metadata } from "next";
import { ChapterNote } from "@/components/sections/chapters/ChapterNote";
import { hallPathway } from "@/lib/content/chapters";
import { CadetsTitle, CadetDrillShowcase, CreedCard, DayClock, MilestoneReels, PassportObject, Spotlights, UniformSpec, ValourLine } from "@/components/sections/cadets/CadetScenes";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { doctrineLine } from "@/lib/content/doctrine";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";

export const metadata: Metadata = {
  alternates: { canonical: "/cadets" },
  title: "The Hall of Valour",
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
      {/* Chapter 12 (29 Nov 2026): intra-school meets, varsity colours and the STPCI/EFI pathway. */}
      <ChapterNote note={hallPathway} painted="cadets-pathway" />
      <DayClock />
      <CreedCard />
      <MilestoneReels />
      {/* Act II directive (29 Nov 2026): the signature closing line, above "Confidence begins with a quiet hello." */}
      <ValourLine />
      <ReplayHeadline typeface="western" id="cadets-replay" label={doctrineLine("first-lesson").label} text={doctrineLine("first-lesson").line} tone="dark" defaultMode="lines" />
    </>
  );
}
