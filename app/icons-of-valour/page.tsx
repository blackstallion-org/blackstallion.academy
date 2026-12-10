import type { Metadata } from "next";
import { ChapterHub } from "@/components/sections/chapters/ChapterHub";
import { iconsOfValour as page } from "@/lib/content/chapters";

export const metadata: Metadata = {
  alternates: { canonical: page.route },
  title: "Icons of Valour · Famous Horses",
  description: "Famous warhorses and their riders: Maharana Pratap and Chetak, Rani Lakshmibai of Jhansi, and Alexander the Great and Bucephalus.",
};

/** Chapter 05 · Icons of Valour (owner's directive, 29 Nov 2026): Pratap & Chetak, Rani Lakshmibai, Alexander & Bucephalus. */
export default function IconsOfValourPage() {
  return <ChapterHub route={page.route} inscription={page.inscription} voice={page.voice} lede={page.lede} stories={page.stories} />;
}
