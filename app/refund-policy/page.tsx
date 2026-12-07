import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/legal/LegalDocument";
import { refundPolicy } from "@/lib/content/legal";

/** DRAFT for lawyer review (D9): kept out of search and out of the sitemap until signed off. */
export const metadata: Metadata = {
  title: `${refundPolicy.title} (draft)`,
  description: refundPolicy.description,
  alternates: { canonical: refundPolicy.href },
  robots: { index: false, follow: true },
};

export default function RefundPolicyPage() {
  return <LegalDocument doc={refundPolicy} />;
}
