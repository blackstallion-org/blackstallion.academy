import type { Metadata } from "next";
import Link from "next/link";
import { GateTitle, Gates } from "@/components/sections/contact/Gates";
import { GateBondScene } from "@/components/sections/contact/GateBondScene";
import { corridors, entity, hq } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact & Command Desk",
  description: "Enrol a cadet, partner your campus or schedule an inaugural showcase with The Black Stallion Academy of Horsemanship.",
};

export default function ContactPage() {
  return (
    <>
      <GateTitle />
      <Gates />
      <GateBondScene />

      {/* §2 · The Citadel · Mokila HQ, and the three public inboxes (owner's blueprint, 28 Nov 2026) */}
      <section id="hq" aria-labelledby="hq-h" className="gutter relative scroll-mt-24 pb-[clamp(6rem,14vh,12rem)]">
        <p className="label text-brass">Headquarters</p>
        <h2 id="hq-h" className="mt-3">
          <span className="t-inscribe block text-[clamp(1.6rem,3vw,2.4rem)] tracking-[0.08em] text-bone">{hq.name.toUpperCase()}</span>
          <span className="t-voice block text-[clamp(1.6rem,3vw,2.4rem)] text-gold">{hq.place}.</span>
        </h2>
        <p className="t-story mt-4 max-w-xl text-lg text-sand">
          {hq.area}. <span className="text-dust">{hq.address}.</span>
          {!hq.addressConfirmed && <span className="font-mono ml-3 text-[0.65rem] tracking-[0.14em] text-dust">SAMPLE</span>}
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

      {/* §3 · Coordinates */}
      <section aria-label="Coordinates" className="gutter relative pb-[clamp(6rem,14vh,12rem)]">
        <dl className="grid gap-px bg-line md:grid-cols-3">
          {[
            ["City", entity.city],
            ["Office", "Office of the Executive Chairman"],
            ["Hours", "Mon–Sat · 09:00–18:00 IST (sample)"],
          ].map(([k, v]) => (
            <div key={k} className="bg-night p-6">
              <dt className="label text-dust">{k}</dt>
              <dd className="t-voice mt-2 text-xl text-bone">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-center">
          <Link href="/history/marwar" className="label text-gold hover:text-bone">
            Begin again at chapter one →
          </Link>
        </p>
      </section>
    </>
  );
}
