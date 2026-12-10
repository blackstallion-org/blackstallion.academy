import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import type { Metadata } from "next";
import { MarwarStory } from "@/components/sections/marwar-history/MarwarStory";
import { page } from "@/lib/content/history/marwar";

export const metadata: Metadata = {
  alternates: { canonical: page.route },
  title: "Marwar Horse Heritage",
  description: "The Rathore horsemen of Marwar, Sir Pratap Singh, the Jodhpur Lancers and the living Marwari horse: seven chapters of paintings and archive photographs.",
};

/** Reel 18 (17 Nov 2026 order) · Marwar: the horse, the crown & the empire. Paintings beside genuine archive photographs. */
export default function Page() {
  return (
    <>
      <ChapterBreadcrumb path="/history/marwar" />
      <MarwarStory />
    </>
  );
}
