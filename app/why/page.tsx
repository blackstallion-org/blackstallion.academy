import type { Metadata } from "next";
import { HorsePlate } from "@/components/sections/why/HorsePlate";
import { BreathCue } from "@/components/film/BreathCue";
import { AnchorLine, BigSlider, Glass, HealthBenefits, SovereignCrucible, TrainList, WhyTitle } from "@/components/sections/why/WhyScenes";
import { QuoteDeck } from "@/components/motion/QuoteDeck";

export const metadata: Metadata = {
  alternates: { canonical: "/why" },
  title: "Crisis & Cure",
  description: "Screens fold a child's spine and scatter attention. A partner of several hundred kilograms asks for presence, poise and a quiet mind.",
};

export default function WhyPage() {
  return (
    <>
      <WhyTitle />
      <Glass />
      <HorsePlate />
      <BreathCue />
      <SovereignCrucible />
      <BigSlider />
      <TrainList />
      <HealthBenefits />
      <AnchorLine />
      <QuoteDeck id="why-doctrine" start="sovereign" />
    </>
  );
}
