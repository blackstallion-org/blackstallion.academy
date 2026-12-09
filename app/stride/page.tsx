import type { Metadata } from "next";
import { MovementLab } from "@/components/sections/stride/MovementLab";

export const metadata: Metadata = {
  alternates: { canonical: "/stride" },
  title: "How a Horse's Walk Moves You",
  description: "How a horse's walk moves the rider: four beats, one moving back, a seat that follows. Watch the stride frame by frame in a movement laboratory.",
};

export default function StridePage() {
  return <MovementLab headingAs="h1" />;
}
