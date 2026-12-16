import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to delete your BSAH app account: from inside the app, or by writing to us.",
  alternates: { canonical: "/delete-account" },
  // A draft page: not indexed until counsel signs it off.
  robots: { index: false, follow: false },
};

/** Draft text from the app repo, docs/release/ACCOUNT_DELETION_PAGE.md (web page version), verbatim. Values not yet decided stay "[to be filled]". */
const TO_FILL = "[to be filled]";
const DRAFT_DATE = "15 December 2026";

const steps = ["Open BSAH on your phone.", "Go to Settings (gear icon).", "Scroll to Delete Account.", "Follow the on-screen instructions."];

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
          Email {TO_FILL} (privacy contact email) with the subject line &ldquo;Account Deletion Request&rdquo; and include the email address associated with your account.
          We will process your request within {TO_FILL} business days.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="what-happens">
        <h2 id="what-happens" className="t-voice text-2xl text-bone">What happens to your data</h2>
        <p className="mt-4 leading-relaxed text-sand">
          Deleting your account will permanently remove your personal data from BSAH, including your name, email address, and sign-in credentials.
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-sand marker:text-brass">
          <li><strong className="font-semibold text-bone">Your account</strong> is deactivated immediately and scheduled for permanent deletion.</li>
          <li><strong className="font-semibold text-bone">Session records</strong> (scores, notes) that involve other people (instructors, cadets) may be retained in anonymised form for the academy&rsquo;s records, per our data retention policy.</li>
          <li><strong className="font-semibold text-bone">Video clips</strong> of your child&rsquo;s sessions will be permanently deleted.</li>
          <li><strong className="font-semibold text-bone">Consent records</strong> are retained as an audit trail for a limited period, as required by our legal obligations, then permanently deleted.</li>
          <li><strong className="font-semibold text-bone">Care logs and attendance records</strong> (for staff accounts) may be retained in anonymised form for the hub&rsquo;s operational records.</li>
        </ul>
        <p className="mt-4 leading-relaxed text-sand">This action cannot be undone once the deletion is completed. You can cancel a pending request from Settings before it is processed.</p>
      </section>

      <p className="mt-16 flex flex-wrap gap-x-8 gap-y-4">
        <Link href="/privacy" className="label text-gold hover:text-bone">Privacy notice</Link>
        <Link href="/contact" className="label text-gold hover:text-bone">← Back to the gate</Link>
      </p>
    </article>
  );
}
