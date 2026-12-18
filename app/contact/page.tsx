import type { Metadata } from "next";
import Link from "next/link";
import { GateTitle, Gates } from "@/components/sections/contact/Gates";
import { GateBondScene } from "@/components/sections/contact/GateBondScene";
import { CommandExperience } from "@/components/sections/command/CommandExperience";
import { corridors, entity, hq } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact & Admissions",
  description: "Enrol your child, bring horse riding to your school campus or book an inaugural showcase. Write to the Black Stallion Academy in Hyderabad.",
};

export default function ContactPage() {
  return (
    <>
      <GateTitle />
      <Gates />
      <GateBondScene />

      {/* §2 · The Command Terminal: questions answered on the spot (Chapter 18 · The Gate & Command, owner's directive 29 Nov 2026) */}
      <CommandExperience guide />

      {/* §3 · The registered headquarters and the three public inboxes */}
      <section id="hq" aria-labelledby="hq-h" className="gutter relative scroll-mt-24 pb-[clamp(6rem,14vh,12rem)]">
        <p className="label text-brass">Headquarters</p>
        <h2 id="hq-h" className="mt-3">
          <span className="t-inscribe block text-[clamp(1.6rem,3vw,2.4rem)] tracking-[0.08em] text-bone">{hq.name.toUpperCase()}</span>
          <span className="t-voice block text-[clamp(1.6rem,3vw,2.4rem)] text-gold">{hq.area}.</span>
        </h2>
        <p className="t-story mt-4 max-w-xl text-lg text-sand">
          {hq.note}
        </p>
        <ul className="mt-10 grid gap-px bg-line md:grid-cols-3" aria-label="Public inboxes">
          {corridors.map((c) => (
            <li key={c.id} className="bg-night p-6">
              <p className="label text-dust">{c.title}</p>
              <a href={`mailto:${c.email}`} className="t-ui mt-2 inline-block min-h-11 break-all py-2 text-bone underline decoration-line underline-offset-4 hover:text-gold">{c.email}</a>
            </li>
          ))}
        </ul>
      </section>

      {/* §4 · Coordinates */}
      <section aria-label="Coordinates" className="gutter relative pb-[clamp(6rem,14vh,12rem)]">
        <dl className="grid gap-px bg-line md:grid-cols-3">
          {[
            ["Office", hq.office],
            ["Desk hours", hq.hours],
          ].map(([k, v]) => (
            <div key={k} className="bg-night p-6">
              <dt className="label text-dust">{k}</dt>
              <dd className="t-voice mt-2 text-xl text-bone">{v}</dd>
            </div>
          ))}
          {/* The official number (chairman's message, 18 Dec 2026): the same as the footer, the schema and the listings. */}
          <div className="bg-night p-6">
            <dt className="label text-dust">Telephone</dt>
            <dd className="t-voice mt-2 text-xl text-bone">
              <a href={entity.phoneHref} className="inline-block min-h-11 py-1 underline decoration-line underline-offset-4 hover:text-gold">
                {entity.phone}
              </a>
            </dd>
          </div>
        </dl>
        <p className="mt-10 text-center">
          <Link href="/legend" className="label text-gold hover:text-bone">
            Begin again at chapter one →
          </Link>
        </p>
      </section>
    </>
  );
}
