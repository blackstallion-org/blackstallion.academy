import type { Metadata } from "next";
import { CommandExperience } from "@/components/sections/command/CommandExperience";
import { CommandHero } from "@/components/sections/command/CommandHero";

export const metadata: Metadata = {
  alternates: { canonical: "/command" },
  title: "Questions & Answers",
  description: "Answers about enrolment, horse riding programmes, school campus partnerships, safety and the curriculum at the Black Stallion Academy.",
};

export default function CommandPage() {
  return (
    <>
      <CommandHero />
      <CommandExperience />
    </>
  );
}
