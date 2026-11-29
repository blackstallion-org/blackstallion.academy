import type { Metadata } from "next";
import { ChapterHub } from "@/components/sections/chapters/ChapterHub";
import { iconsOfValour as page } from "@/lib/content/chapters";

export const metadata: Metadata = {
  alternates: { canonical: page.route },
  title: page.title,
  description: page.description,
};

/** Chapter 05 · Icons of Valour (owner's directive, 29 Nov 2026): Pratap & Chetak, Rani Lakshmibai, Alexander & Bucephalus. */
export default function IconsOfValourPage() {
  return <ChapterHub route={page.route} inscription={page.inscription} voice={page.voice} lede={page.lede} stories={page.stories} />;
}
