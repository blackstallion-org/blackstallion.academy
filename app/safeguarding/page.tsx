import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/LegalDocument";
import { safeguarding } from "@/lib/content/legal";

/** DRAFT for lawyer review (D9): kept out of search and out of the sitemap until signed off. */
export const metadata: Metadata = {
  title: `${safeguarding.title} (draft)`,
  description: safeguarding.description,
  alternates: { canonical: safeguarding.href },
  robots: { index: false, follow: true },
};

export default function SafeguardingPage() {
  return <LegalDocument doc={safeguarding} />;
}
