import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import type { Metadata } from "next";
import { PersonalStoryPage } from "@/components/history-scroll/HistoryPages";
import { lakshmibai } from "@/lib/content/history/lakshmibai";

export const metadata: Metadata = {
  alternates: { canonical: lakshmibai.route },
  title: "Rani Lakshmibai of Jhansi",
  description: "Rani Lakshmibai of Jhansi in eight painted scenes: learning to ride at Bithur, the siege of 1858, the night she left the fort and the road to Gwalior.",
};

export default function Page() {
  return (
    <>
      <ChapterBreadcrumb path="/story/rani-lakshmibai" />
      <PersonalStoryPage page={lakshmibai} />
    </>
  );
}
