import type { Metadata } from "next";
import { MorningCurtain } from "@/components/sections/parents/MorningCurtain";
import { HoofPath, ParentsTitle, Receipt, StandingOrders } from "@/components/sections/parents/ParentScenes";
import { GuardianWindows } from "@/components/sections/parents/GuardianWindows";
import { CadetAdmissionPortal } from "@/components/sections/parents/CadetAdmissionPortal";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { doctrineLine } from "@/lib/content/doctrine";
import { ParentRingVisit } from "@/components/sections/campaign/CampaignSections";

export const metadata: Metadata = {
  alternates: { canonical: "/parents" },
  title: "The Guardian · Sovereign Parent Portal",
  description: "For parents and guardians: the BSAH Guardian App (progress, attendance, milestones and same-day session notes), safety, fees and admissions in five steps.",
};

export default function ParentsPage() {
  return (
    <>
      <ParentsTitle />
      {/* The five windows, tied to the scroll (Act II directive, 29 Nov 2026). */}
      <GuardianWindows />
      {/* 14 Nov 2026: parents at the riding ring (AI illustrations of the concept). */}
      <ParentRingVisit />
      <MorningCurtain />
      <HoofPath />
      <Receipt />
      <StandingOrders />
      <CadetAdmissionPortal />

      {/* Act II directive (29 Nov 2026): the separate "Enrol a cadet." banner is gone; the application portal above is the one path. */}
      <ReplayHeadline typeface="brush" id="parents-replay" label={doctrineLine("guardian").label} text={doctrineLine("guardian").line} tone="dark" defaultMode="lines" />
    </>
  );
}
