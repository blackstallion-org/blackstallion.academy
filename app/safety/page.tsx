import type { Metadata } from "next";
import { SafetyKineticStage } from "@/components/sections/safety/SafetyKineticStage";
import { SafetyKitScroll } from "@/components/sections/safety/SafetyKitScroll";
import { NumberWall, OrdersOfTheDay, People, SafetyTitle, ShieldColumns } from "@/components/sections/safety/SafetyScenes";
import { StableCare } from "@/components/sections/safety/StableCare";
import { PageCurtain } from "@/components/sections/shared/PageCurtain";

export const metadata: Metadata = {
  alternates: { canonical: "/safety" },
  title: "Riding Safety for Children",
  description: "How the academy keeps young riders safe: former cavalry instructors, certified helmets and boots, calm school horses and daily veterinary checks.",
};

export default function SafetyPage() {
  return (
    <>
      <SafetyTitle />
      <ShieldColumns />
      {/* Care before every ride: one saddle-room plate and the five-step pre-ride check (founder's Chapter 10 directive). */}
      <StableCare />
      <OrdersOfTheDay />
      <PageCurtain page="safety" />
      <SafetyKineticStage />
      {/* The riding kit, one piece per scroll step (helmet, bridle, saddle, stirrups, whip, gloves, boots), before the numbers. */}
      <SafetyKitScroll />
      <NumberWall />
      <People />
    </>
  );
}
