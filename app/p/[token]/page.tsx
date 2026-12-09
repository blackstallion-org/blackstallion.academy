import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { headers } from "next/headers";
import { ArenaActionSheet } from "@/components/instructor/ArenaActionSheet";
import { ActivatePassportForm } from "@/components/instructor/ActivatePassportForm";
import { QrSeal } from "@/components/brand/QrSeal";
import { hubs } from "@/lib/content/schools";
import { resolvePassportView, type PassportView } from "@/lib/passport/server";
import { passportUrl } from "@/lib/passport/token";

/**
 * One placeholder so the site shell (whose navigation reads the pathname) is prerendered, as /verify/[code] does with its samples.
 * Every real token renders on request (the shell is static; the view streams in per request). The placeholder only seeds the shell:
 * whatever the registry says about it is looked up at request time like any other code.
 */
export function generateStaticParams() {
  return [{ token: "BSAH-DEMO-26-AAAA" }];
}

export const metadata: Metadata = {
  title: "Sovereign Passport",
  description: "Activate or verify a Sovereign Cadet Passport.",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

/**
 * /p/[token] · the address every printed Sovereign Passport's QR code opens (founder's engineering directive, 30 Nov 2026). What it
 * shows depends on the token and the viewer, decided on the server (lib/passport/server.ts):
 *  - unclaimed: Activate Sovereign Passport (sign in first, then the form);
 *  - a signed-in instructor of the cadet's hub: the arena action sheet (attendance + 10-second clip);
 *  - otherwise, once claimed: the read-only verification seal. Private fields are never read.
 */
function Shell({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section aria-labelledby="passport-h" className="gutter mx-auto max-w-3xl py-[clamp(6.5rem,13vh,9rem)]">
      <p className="label text-brass">{eyebrow}</p>
      <h1 id="passport-h" className="t-voice mt-4 text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-bone">
        {title}
      </h1>
      {children}
    </section>
  );
}

function Body({ view }: { view: PassportView }) {
  switch (view.kind) {
    case "invalid":
    case "unknown":
      return (
        <Shell eyebrow="Sovereign Passport" title="Not recognised.">
          <p className="t-story mt-6 text-lg text-sand">
            This code is not a Sovereign Passport we issued. Check the code printed inside the passport, or contact{" "}
            <a className="text-gold underline" href="mailto:parents@blackstallion.academy">
              parents@blackstallion.academy
            </a>
            .
          </p>
        </Shell>
      );
    case "unconfigured":
      return (
        // Read by a parent holding a printed QR code before passports are switched on (Lane 5, 8 Dec 2026): calm, no blame,
        // no technical words, and one clear thing to do (nothing, keep it safe) plus a person to ask.
        <Shell eyebrow={`Sovereign Passport · ${view.token}`} title="Thank you for scanning. There is nothing more to do today.">
          <p className="t-story mt-6 text-lg text-sand">Passports are switched on when the academy opens its records. Until then this page cannot show a cadet&rsquo;s record, and nothing has gone wrong.</p>
          <p className="t-story mt-4 text-lg text-sand">Keep the printed passport safe: the same code and QR will work once it is switched on.</p>
          <p className="t-ui mt-6 text-sm text-dust">Questions? Write to <a href="mailto:parents@blackstallion.academy" className="text-gold underline underline-offset-4">parents@blackstallion.academy</a>.</p>
        </Shell>
      );
    case "busy":
      return (
        <Shell eyebrow={`Sovereign Passport · ${view.token}`} title="Too many look-ups just now.">
          <p className="t-story mt-6 text-lg text-sand">Please try again in a few minutes.</p>
        </Shell>
      );
    case "revoked":
      return (
        <Shell eyebrow={`Sovereign Passport · ${view.token}`} title="This passport has been withdrawn.">
          <p className="t-story mt-6 text-lg text-sand">A withdrawn passport cannot be activated or verified. Contact parents@blackstallion.academy if you think this is a mistake.</p>
        </Shell>
      );
    case "demo":
      return (
        <Shell eyebrow={`Demonstration passport · ${view.token}`} title="A specimen for schools.">
          <p className="t-story mt-6 text-lg text-sand">This passport is a demonstration copy for principals and administrators. It cannot be activated for a cadet.</p>
        </Shell>
      );
    case "activate":
      return (
        <Shell eyebrow={`Sovereign Passport · ${view.token}`} title="Activate your Sovereign Passport.">
          <p className="t-story mt-6 text-lg text-sand">
            One step: tell us who carries this passport. The code can be activated once, by the cadet&rsquo;s parent or guardian.
          </p>
          {view.signedIn ? (
            <ActivatePassportForm token={view.token} hubs={hubs.map((h) => ({ slug: h.slug, label: h.short }))} />
          ) : (
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={`/admin/login?next=${encodeURIComponent(`/p/${view.token}`)}`} className="label border border-gold bg-gold px-6 py-4 text-night hover:bg-bone">
                Sign in with your phone or email
              </Link>
              <p className="w-full text-sm text-dust">New to the academy? Signing in with your phone creates your parent account.</p>
            </div>
          )}
        </Shell>
      );
    case "instructor":
      return <ArenaActionSheet sheet={view.sheet} />;
    case "seal":
      return (
        <Shell eyebrow="Sovereign Passport Verification Seal" title={view.seal.name || "Sovereign Cadet"}>
          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            {[
              ["Rank", view.seal.rank],
              ["Riding hours", `${view.seal.ridingHours} h`],
              ["Hub", view.seal.hub],
              ["STPCI / EFI status", view.seal.efiRegistered ? "Registered with the EFI" : "STPCI pathway"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label text-dust">{k}</dt>
                <dd className="t-voice mt-1 text-2xl text-bone">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <QrSeal href={passportUrl(view.token)} label="Verified passport" code={view.token} className="w-32" />
            <p className="max-w-sm text-sm text-dust">Only these details are public. Contact, medical and payment details stay private to the family and the academy.</p>
          </div>
        </Shell>
      );
  }
}

async function Passport({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const h = await headers();
  const client = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim().slice(0, 64);
  const view = await resolvePassportView(token, client);
  return <Body view={view} />;
}

export default function PassportPage({ params }: { params: Promise<{ token: string }> }) {
  // Per request (the viewer's session decides the view), so it renders inside Suspense under cacheComponents.
  return (
    <Suspense fallback={<div className="gutter min-h-[60svh] pt-32 text-dust">Opening the passport…</div>}>
      <Passport params={params} />
    </Suspense>
  );
}
