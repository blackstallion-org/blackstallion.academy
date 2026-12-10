import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import type { Metadata } from "next";
import { AnthologyPage } from "@/components/history-scroll/HistoryPages";
import { world } from "@/lib/content/history/world";

export const metadata: Metadata = {
  alternates: { canonical: world.route },
  title: "History of the Horse in the World",
  description: "Horsemanship across the world, illustrated: Xenophon, the Silk Roads, the Mongol relay, the Bedouin mare, the riding hall in Vienna and Napoleon's Marengo.",
};

export default function Page() {
  return (
    <>
      <ChapterBreadcrumb path="/history/world" />
      <AnthologyPage page={world} />
    </>
  );
}
