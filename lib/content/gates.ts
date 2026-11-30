import { inr, priceLabel, total } from "./pricing";

/**
 * Chapter 18 · The Gate & Command (/contact): the three corridors' copy (founder's unified directive for Chapters 17 & 18,
 * 30 Nov 2026). The forms' fields stay with the form (components/sections/contact/Gates.tsx); fees come from pricing.ts only.
 * No tuition-share wording in public: the commercial terms live in the gated School Board & Partnership Brief.
 */
export type GateId = "parents" | "schools" | "audit";

export const gateCopy: Record<GateId, { title: string; header: string; sub: string; line: string; pricing?: string[]; email: string; submit: string }> = {
  parents: {
    title: "Enrol a cadet",
    header: "Enrol a Cadet",
    sub: "Sovereign Character Academy",
    line: "Structured horsemanship and character training for school-age cadets.",
    pricing: [`Core Cadets: ${priceLabel.core} per month (${inr(total.monthly)} incl. GST)`, `Welcome Kit, paid once: ${priceLabel.kit} (${inr(total.kit)} incl. GST)`, `First month with kit: ${inr(total.firstMonth)}`],
    email: "parents@blackstallion.academy",
    submit: "SUBMIT CADET APPLICATION",
  },
  schools: {
    title: "Partner your campus",
    header: "Partner Your Campus",
    sub: "Equestrian programme partnership",
    line: "Institutional equestrian programme partnership for schools building a 6-stall arena to BSAH specification.",
    email: "partners@blackstallion.academy",
    submit: "REQUEST CAMPUS BLUEPRINT",
  },
  audit: {
    title: "Schedule an inaugural showcase",
    header: "Schedule an Inaugural Showcase",
    sub: "Inaugural Assembly Horsemanship Showcase",
    line: "Live school assembly horsemanship demonstration covering horses, arena drills, and cadet standards.",
    email: "partners@blackstallion.academy",
    submit: "REQUEST INAUGURAL SHOWCASE",
  },
};
