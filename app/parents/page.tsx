import type { Metadata } from "next";
import { MorningCurtain } from "@/components/sections/parents/MorningCurtain";
import { HoofPath, ParentsTitle, Receipt, StandingOrders } from "@/components/sections/parents/ParentScenes";
import { GuardianWindows } from "@/components/sections/parents/GuardianWindows";
import { CadetAdmissionPortal } from "@/components/sections/parents/CadetAdmissionPortal";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";
import { ParentRingVisit } from "@/components/sections/campaign/CampaignSections";

export const metadata: Metadata = {
  alternates: { canonical: "/parents" },
  title: "Horse Riding for Kids, Hyderabad",
  description: "Horse riding classes for kids in Hyderabad, aged 6 to 17, on their own school campus: safety, fees, the Guardian App and admission in five steps.",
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
      <ReplayHeadline typeface="brush" id="parents-replay" label="The guardian vow" text="You watch them discover who they are." tone="dark" defaultMode="lines" />
    </>
  );
}
