"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FilmImage } from "@/components/film/FilmImage";
import { Headline } from "@/components/film/Headline";
import { ReelMark } from "@/components/film/Marks";
import { LeadForm, type Field } from "@/components/sections/shared/LeadForm";
import { ease } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import { inr, priceLabel, total } from "@/lib/content/pricing";
import { network } from "@/lib/content/schools";
import { reelNo } from "@/lib/content/site";

/** Title card · T16 gate. Signature: two gate halves part to reveal the page. */
export function GateTitle() {
  return (
    <section aria-labelledby="gate-h" className="tone-photo relative min-h-[92svh] overflow-hidden bg-night">
      <FilmImage name="contactGate" priority />
      <div aria-hidden className="absolute inset-0 shade-b" />
      {/* a low scrim so the title and line stay readable where the lit gap between the doors runs behind them on phones */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgb(14_10_8/0.82)_0%,rgb(14_10_8/0.35)_45%,transparent_70%)]" />
      <motion.div aria-hidden className="absolute inset-y-0 left-0 w-1/2 border-r border-line bg-[linear-gradient(90deg,#2a1d15,#493126)]" initial={{ x: "0%" }} animate={{ x: "-100%" }} transition={{ duration: 2.25, ease: ease.inOut, delay: 0.45 }} />
      <motion.div aria-hidden className="absolute inset-y-0 right-0 w-1/2 border-l border-line bg-[linear-gradient(270deg,#2a1d15,#493126)]" initial={{ x: "0%" }} animate={{ x: "100%" }} transition={{ duration: 2.25, ease: ease.inOut, delay: 0.45 }} />
      <div className="gutter relative flex min-h-[92svh] flex-col justify-end pb-[10vh]">
        <ReelMark n={reelNo("/contact")} act="ledger" />
        {/* R13 (2 Nov 2026): the title reads as one large, bold line on the dark gate (it was dark ink on a dark photograph). */}
        <Headline
          id="gate-h"
          as="h1"
          size="poster"
          animate="mount"
          delay={1.2}
          className="mt-6 [text-shadow:0_2px_22px_rgba(0,0,0,0.75)] max-sm:text-[4rem]"
          inscriptionClassName="text-[0.62em] font-semibold tracking-[0.03em] text-bone"
          inscription="The arena"
          voice="is open."
        />
        <p className="t-story mt-6 text-lede text-sand [text-shadow:0_1px_10px_rgba(0,0,0,0.8)]">Three corridors. Choose yours.</p>
      </div>
    </section>
  );
}

type GateId = "parents" | "schools" | "audit";

/** Target regional zones: every corridor code in `network` (ten circuits, Chapter 13 directive), grouped by circuit. Proposed corridors, not operating campuses. */
const zoneGroups = network.map((z) => ({
  label: `Zone ${z.code} · ${z.name}`,
  options: z.subzones.map((s) => `${s.code} · ${s.name}`),
}));

/** Onboarding gate logic (Directive 04 §4 / Master Directive Layer 16). Headers, fields and buttons as specified. */
const gates: { id: GateId; title: string; header: string; sub: string; line: string; pricing?: string[]; email: string; fields: Field[]; submit: string }[] = [
  {
    id: "parents",
    title: "Enrol a cadet",
    header: "Enrol a Cadet",
    sub: "Sovereign Character Academy",
    line: "Cadet enrolment portal for parents and guardians.",
    pricing: [`Core Cadets: ${priceLabel.core} per month (${inr(total.monthly)})`, `Welcome Kit, paid once: ${priceLabel.kit} (${inr(total.kit)})`, `First month with kit: ${inr(total.firstMonth)}`],
    email: "parents@blackstallion.academy",
    submit: "SUBMIT CADET APPLICATION",
    fields: [
      { name: "name", label: "Parent / Guardian Name", required: true, autoComplete: "name" },
      { name: "student", label: "Student Name & Age", required: true, hint: "e.g. Aarav, 11" },
      { name: "zone", label: "Target Regional Zone", type: "select", groups: zoneGroups, required: true, wide: true },
      { name: "email", label: "Email", type: "email", autoComplete: "email", hint: "Email or phone required" },
      { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
      { name: "message", label: "Questions", type: "textarea" },
    ],
  },
  {
    id: "schools",
    title: "Partner your campus",
    header: "Partner Your Campus",
    sub: "Equestrian programme partnership",
    line: "Campus partnership portal. Your campus builds the arena to BSAH’s specification; BSAH commands the standard. The commercial terms are in the School Board & Partnership Brief, opened with a Board Access Code.",
    email: "partners@blackstallion.academy",
    submit: "REQUEST CAMPUS BLUEPRINT",
    fields: [
      { name: "name", label: "Trustee / Principal Name", required: true, autoComplete: "name" },
      { name: "organisation", label: "Institution Name & Location", required: true, autoComplete: "organization", wide: true },
      { name: "acreage", label: "Acreage", type: "select", required: true, options: ["About 0.18–0.21 acre (6-stall base)", "0.25–0.5 acre", "More than 0.5 acre"] },
      { name: "capacity", label: "Student Capacity", type: "select", required: true, options: ["60–100 cadets", "100–200 cadets", "200+ cadets"] },
      { name: "email", label: "Official Email", type: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Official Phone", type: "tel", required: true, autoComplete: "tel" },
      { name: "message", label: "Anything we should know", type: "textarea" },
    ],
  },
  {
    id: "audit",
    title: "Schedule an inaugural showcase",
    header: "Schedule an Inaugural Showcase",
    sub: "Inaugural Assembly Horsemanship Showcase",
    line: "A live Inaugural Assembly Horsemanship Showcase for your students and parents, with a formal presentation to your board.",
    email: "partners@blackstallion.academy",
    submit: "REQUEST INAUGURAL SHOWCASE",
    fields: [
      { name: "name", label: "Board Member Name", required: true, autoComplete: "name" },
      { name: "designation", label: "Designation", required: true },
      { name: "organisation", label: "Target Campus / Circuit", required: true, autoComplete: "organization", wide: true },
      { name: "date", label: "Proposed Showcase Date", type: "date", required: true },
      { name: "slot", label: "Proposed Showcase Slot", type: "select", required: true, options: ["Morning · 09:00 AM–12:00 PM", "Afternoon · 02:00 PM–05:00 PM"] },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
    ],
  },
];

/** §1 · S60 three corridors: a restrained editorial selector (top rules, short copy, address); the chosen corridor's form opens beneath. */
export function Gates() {
  const [gate, setGate] = useState<GateId>("parents");

  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get("gate");
    const id = window.requestAnimationFrame(() => {
      if (g === "parents" || g === "schools" || g === "audit") setGate(g);
      else if (g === "partners") setGate("schools");
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const g = gates.find((x) => x.id === gate)!;
  const radios = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (next: GateId) => {
    setGate(next);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("gate", next);
      window.history.replaceState(window.history.state, "", url);
    } catch {
      /* ignore */
    }
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = gates.length - 1;
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index === 0 ? last : index - 1)
      : -1;
    if (next < 0) return;
    event.preventDefault();
    choose(gates[next].id);
    radios.current[next]?.focus();
  };

  return (
    <section aria-labelledby="gates-h" data-parallax-skip className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <h2 id="gates-h" className="sr-only">
        Choose a corridor
      </h2>
      <p className="label text-brass">Choose a corridor</p>
      <div className="mt-6 grid gap-x-10 md:grid-cols-3" role="radiogroup" aria-label="Enquiry corridor">
        {gates.map((x, i) => {
          const active = gate === x.id;
          return (
            <button
              key={x.id}
              ref={(el) => {
                radios.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => choose(x.id)}
              onKeyDown={(event) => onKey(event, i)}
              className={cn(
                "group relative flex flex-col border-t py-7 text-left transition-colors duration-300 md:py-9",
                active ? "border-t-2 border-gold" : "border-line hover:border-brass",
              )}
            >
              <span className={cn("t-voice text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight transition-colors", active ? "text-gold" : "text-bone group-hover:text-gold")}>
                {x.title}
              </span>
              <span className="t-ui mt-3 text-sm text-sand">{x.sub}</span>
              <span className="font-mono mt-5 text-xs text-dust [overflow-wrap:anywhere]">{x.email}</span>
              <span aria-hidden className={cn("label mt-5 text-[0.65rem] transition-opacity", active ? "text-brass opacity-100" : "opacity-0")}>
                Selected · form below
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
        <div>
          <p className="label text-brass">Your corridor</p>
          <h3 className="t-voice mt-2 text-display-3 text-bone">
            {g.header} <span className="text-dust">|</span> <span className="text-gold">{g.sub}</span>
          </h3>
          <p className="t-ui mt-4 text-sm text-sand">{g.line}</p>
          {g.pricing && (
            <ul className="mt-6 border-t border-line">
              {g.pricing.map((p) => (
                <li key={p} className="font-mono border-b border-line py-2 text-sm text-sand">
                  {p}
                </li>
              ))}
              <li className="t-ui py-2 text-xs text-dust">Published prices, subject to confirmation at enrolment.</li>
            </ul>
          )}
          <p className="t-ui mt-4 text-sm text-dust">
            Or write to{" "}
            <a href={`mailto:${g.email}`} className="text-gold [overflow-wrap:anywhere] hover:text-bone">
              {g.email}
            </a>
          </p>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={gate} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.72, ease: ease.citadel }}>
            <LeadForm gate={g.id} fields={g.fields} submitLabel={g.submit} fallbackEmail={g.email} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
