import type { Metadata } from "next";
import { AppPhone, AppPillars, AppTitle } from "@/components/sections/app/AppScenes";

export const metadata: Metadata = {
  alternates: { canonical: "/app" },
  title: "The Sovereign App",
  description: "The Sovereign App & Portal: parents see attendance, milestones and the instructor's note; cadets track their rank; instructors keep every ride on the record.",
};

/** The Sovereign App · Chapter 14, The Guardian (founder's launch directive, part 03, 29 Nov 2026). The app is being built (coming soon, no store links); its screens here are SAMPLE DATA and carry the SAMPLE stamp. */
export default function AppPage() {
  return (
    <>
      <AppTitle />
      <AppPillars />
      <AppPhone />
    </>
  );
}
