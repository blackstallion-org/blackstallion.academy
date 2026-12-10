import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import type { Metadata } from "next";
import { AnthologyPage } from "@/components/history-scroll/HistoryPages";
import { india } from "@/lib/content/history/india";

export const metadata: Metadata = {
  alternates: { canonical: india.route },
  title: "History of the Indian Horse",
  description: "Horsemanship in India, illustrated: Marwar, the Shalihotra tradition, the Mughal stables, Shivaji, Skinner's Horse, Manipur's polo ponies and Pushkar.",
};

export default function Page() {
  return (
    <>
      <ChapterBreadcrumb path="/history/india" />
      <AnthologyPage page={india} />
    </>
  );
}
