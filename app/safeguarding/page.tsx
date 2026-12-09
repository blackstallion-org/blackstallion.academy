import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDraftPage } from "@/components/site/LegalDraftPage";
import { LEGAL_DRAFTS_PUBLISHED } from "@/lib/content/legal-status";
import { safeguarding as page } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: page.eyebrow,
  description: page.description,
  alternates: { canonical: page.path },
  // a draft is never indexed, even if someone opens its address directly
  ...(LEGAL_DRAFTS_PUBLISHED ? {} : { robots: { index: false, follow: false } }),
};

export default function Page() {
  // Not public until counsel signs the draft off (lib/content/legal-status.ts).
  if (!LEGAL_DRAFTS_PUBLISHED) notFound();
  return <LegalDraftPage page={page} />;
}
