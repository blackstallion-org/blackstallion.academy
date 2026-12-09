import type { Metadata } from "next";
import { LegalDraftPage } from "@/components/site/LegalDraftPage";
import { safeguarding as page } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: page.eyebrow,
  description: page.description,
  alternates: { canonical: page.path },
};

export default function Page() {
  return <LegalDraftPage page={page} />;
}
