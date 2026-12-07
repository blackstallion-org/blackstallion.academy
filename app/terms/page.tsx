import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/LegalDocument";
import { terms } from "@/lib/content/legal";

/** DRAFT for lawyer review (D9): kept out of search and out of the sitemap until signed off. */
export const metadata: Metadata = {
  title: `${terms.title} (draft)`,
  description: terms.description,
  alternates: { canonical: terms.href },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return <LegalDocument doc={terms} />;
}
