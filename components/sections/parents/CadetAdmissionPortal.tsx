"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { LeadForm, type Field } from "@/components/sections/shared/LeadForm";
import { inr, priceLabel, total } from "@/lib/content/pricing";
import { network } from "@/lib/content/schools";
import { ease } from "@/lib/motion/tokens";
import { Label } from "@/components/film/Marks";
import { BrassBorder } from "@/components/motion/fx/BrassBorder";

const zoneGroups = network.map((z) => ({
  label: `Zone ${z.code} · ${z.name}`,
  options: z.subzones.map((s) => `${s.code} · ${s.name}`),
}));

/**
 * The three steps (Act II directive, 29 Nov 2026): 01 the parent and the cadet; 02 preferred campus / school and prior riding
 * experience; 03 preferred batch timing and the confirmation summary. The server accepts the same fields (app/actions.ts).
 */
const cadetFields: Field[] = [
  { name: "name", label: "Parent / Guardian Name", required: true, autoComplete: "name" },
  { name: "student", label: "Student Name & Age", required: true, hint: "e.g. Aarav, 11" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", hint: "Email or phone required" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "zone", label: "Preferred Campus", type: "select", groups: zoneGroups, required: true, wide: true },
  { name: "school", label: "Child's School", hint: "The school your child attends now" },
  { name: "experience", label: "Prior Riding Experience", type: "select", options: ["None yet", "Some lessons", "Rides regularly"] },
  { name: "batch", label: "Preferred Batch Timing", type: "select", options: ["Morning", "Late afternoon", "Either"], hint: "Morning and late-afternoon batches are scheduled by campus and age group." },
  { name: "message", label: "Questions / Notes", type: "textarea" },
];

const cadetSteps = [
  {
    title: "Tell us about your cadet.",
    description: "Help us understand your child and find the right starting point.",
    fields: ["name", "student", "email", "phone"],
    anyOf: { fields: ["email", "phone"], message: "Leave an email or a phone number so we can reply" },
  },
  {
    title: "Preferred campus and riding experience.",
    description: "Choose the campus nearest your child and tell us how much riding they have done. Every cadet joins Core Cadets.",
    fields: ["zone", "school", "experience"],
  },
  {
    title: "Preferred batch and confirmation.",
    description: "Choose a batch timing, then check your details before sending your enquiry to the academy.",
    fields: ["batch", "message"],
  },
];

export function CadetAdmissionPortal() {
  const [isOpen, setIsOpen] = useState(false);
  const portalId = useId();

  return (
    <section
      id="cadet-admissions"
      aria-labelledby="cadet-adm-h"
      className="gutter relative py-[clamp(5rem,10vh,8rem)]"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-line bg-gradient-to-b from-umber/30 to-night p-6 md:p-10 lg:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Label>Admission Portal</Label>
              <span className="font-mono text-[0.65rem] tracking-wider text-gold uppercase">
                Active Enrolment
              </span>
            </div>
            <h3
              id="cadet-adm-h"
              className="t-voice mt-3 text-3xl text-bone md:text-4xl"
            >
              Cadet Application Form
            </h3>
            <p className="mt-2 max-w-xl text-sm text-sand">
              Begin your child’s journey in the Sovereign Character Academy. Submit
              your application in three simple steps.
            </p>
            {/* The "Find your campus" link from the former "Enrol a cadet." banner (Act II directive: one application path). */}
            <Link href="/schools#hubs" className="label mt-3 inline-block text-gold underline decoration-line underline-offset-4 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              Not sure which campus? Find your campus →
            </Link>
          </div>

          {!isOpen && (
            <BrassBorder
              type="button"
              aria-expanded={isOpen}
              aria-controls={portalId}
              onClick={() => setIsOpen(true)}
              light="--color-night"
              className="group shrink-0 border-transparent bg-gold px-6 py-3.5 text-xs font-mono font-medium tracking-wider uppercase text-night hover:bg-bone hover:text-night"
            >
              <span>Begin Application</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </BrassBorder>
          )}
        </div>

        {/* Benefits bar */}
        <div className="mt-8 grid grid-cols-1 gap-3 border-t border-line/60 pt-6 sm:grid-cols-3">
          <div className="flex items-center gap-3 text-xs text-sand">
            <CheckCircle2 size={16} className="text-gold shrink-0" aria-hidden />
            <span>Core Cadets: {priceLabel.core} / month ({inr(total.monthly)})</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-sand">
            <ShieldCheck size={16} className="text-gold shrink-0" aria-hidden />
            <span>Welcome Kit, once: {priceLabel.kit} ({inr(total.kit)})</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-sand">
            <CheckCircle2 size={16} className="text-gold shrink-0" aria-hidden />
            <span>First month with kit: {inr(total.firstMonth)}</span>
          </div>
        </div>

        {/* Interactive Form Panel */}
        <div id={portalId}>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              onAnimationComplete={() => document.getElementById(portalId)?.querySelector<HTMLElement>("input:not([type=hidden]):not([tabindex='-1'])")?.focus({ preventScroll: true })}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: ease.citadel }}
              className="overflow-hidden"
            >
              <div className="mt-8 border-t border-line pt-8">
                <LeadForm
                  gate="parents"
                  fields={cadetFields}
                  steps={cadetSteps}
                  submitLabel="SUBMIT CADET APPLICATION"
                  fallbackEmail="parents@blackstallion.academy"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
