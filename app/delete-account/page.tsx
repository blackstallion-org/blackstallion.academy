import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to delete your BSAH app account: from inside the app, or by writing to us.",
  alternates: { canonical: "/delete-account" },
  // A draft page: not indexed until counsel signs it off.
  robots: { index: false, follow: false },
};

/**
 * Draft text. It follows the app repo, docs/release/ACCOUNT_DELETION_PAGE.md ("Corrected web page text"), and the words on the
 * app's own Delete account screen: a request the academy completes by hand, never "immediately". Values not yet decided stay
 * "[to be filled]".
 */
const TO_FILL = "[to be filled]";
const DRAFT_DATE = "22 December 2026";
const PRIVACY_EMAIL = "privacy@blackstallion.academy";

const steps = ["Open BSAH on your phone and sign in.", "Go to Settings, then Delete account.", "Type the confirmation word and press Request deletion.", "Keep the reference number. You can follow the request on the same screen."];

export default function DeleteAccountPage() {
  return (
    <article className="gutter mx-auto max-w-3xl pb-[clamp(6rem,14vh,12rem)] pt-32">
      <div role="note" data-legal-draft className="parchment border border-brass/60 px-5 py-4">
        <p className="label text-gold">Draft — pending legal review · {DRAFT_DATE}</p>
        <p className="mt-2 text-sm leading-relaxed text-sand">
          This page is a working draft. It has not yet been approved by the academy&rsquo;s lawyers. Details still to be confirmed are marked {TO_FILL}.
        </p>
      </div>
      <h1 className="t-voice mt-10 text-display-2 text-bone">Delete your BSAH account</h1>

      <section className="mt-12" aria-labelledby="in-app">
        <h2 id="in-app" className="t-voice text-2xl text-bone">Delete it from the app</h2>
        <p className="mt-4 leading-relaxed text-sand">You can delete your BSAH account from within the app:</p>
        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-sand marker:text-brass">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="by-email">
        <h2 id="by-email" className="t-voice text-2xl text-bone">If you cannot open the app</h2>
        <p className="mt-4 leading-relaxed text-sand">
          Write to <a href={`mailto:${PRIVACY_EMAIL}?subject=Account%20deletion%20request`} className="text-gold underline underline-offset-2 hover:text-bone">{PRIVACY_EMAIL}</a> from
          the address you sign in with, with the subject &ldquo;Account deletion request&rdquo;.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="what-happens">
        <h2 id="what-happens" className="t-voice text-2xl text-bone">What happens to your data</h2>
        <p className="mt-4 leading-relaxed text-sand">
          The academy reviews each request and completes it by hand, within {TO_FILL} days. Nothing is deleted the moment you ask.
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-sand marker:text-brass">
          <li><strong className="font-semibold text-bone">Your account.</strong> When the request is completed, your sign-in is closed and your profile and contact details are deleted.</li>
          <li><strong className="font-semibold text-bone">Your child&rsquo;s records.</strong> Academy records about your children are not deleted by this request. To ask about them, write to the address above.</li>
          <li><strong className="font-semibold text-bone">Records we must keep.</strong> Records the law requires us to keep, such as payment records, are kept only for as long as the law requires: {TO_FILL}.</li>
        </ul>
        <p className="mt-4 leading-relaxed text-sand">You can cancel in the app while the request is waiting for review. A completed deletion cannot be undone.</p>
      </section>

      <p className="mt-16 flex flex-wrap gap-x-8 gap-y-4">
        <Link href="/privacy" className="label text-gold hover:text-bone">Privacy notice</Link>
        <Link href="/contact" className="label text-gold hover:text-bone">← Back to the gate</Link>
      </p>
    </article>
  );
}
