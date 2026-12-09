import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import type { Metadata } from "next";
import { PersonalStoryPage } from "@/components/history-scroll/HistoryPages";
import { pratapChetak } from "@/lib/content/history/pratap-chetak";

export const metadata: Metadata = {
  alternates: { canonical: pratapChetak.route },
  title: "Maharana Pratap & Chetak",
  description: "Maharana Pratap and his horse Chetak at the Battle of Haldighati, 1576: eight painted scenes from the Mughal histories and Rajput tradition.",
};

export default function Page() {
  return (
    <>
      <ChapterBreadcrumb path="/story/pratap-chetak" />
      <PersonalStoryPage page={pratapChetak} />
    </>
  );
}
