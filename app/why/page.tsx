import type { Metadata } from "next";
import { HorsePlate } from "@/components/sections/why/HorsePlate";
import { BreathCue } from "@/components/film/BreathCue";
import { AnchorLine, BigSlider, Glass, HealthBenefits, SovereignCrucible, TrainList, WhyTitle } from "@/components/sections/why/WhyScenes";
import { ReplayHeadline } from "@/components/motion/ReplayHeadline";

export const metadata: Metadata = {
  alternates: { canonical: "/why" },
  title: "Why Horse Riding for Kids",
  description: "Screens fold a child's spine and scatter attention. Riding a horse asks for presence, posture and a quiet mind. Why horse riding is good for children.",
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
      <ReplayHeadline typeface="condensed" id="why-replay" label="The sovereign truth" text="A horse cannot be deceived by an algorithm." tone="dark" defaultMode="words" />
    </>
  );
}
