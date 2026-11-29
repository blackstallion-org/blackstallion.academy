/**
 * SERVER ONLY. The commercial terms of a BSAH campus partnership (founder's launch directive, 29 Nov 2026): the revenue-share slabs,
 * the host-school vs BSAH obligations and the MOU's commercial clauses. They are shown only to a board access session, so this module
 * must never be imported by a "use client" file (directly or through another module): anything a client component imports is
 * shipped to every visitor in public JavaScript. Server components pass what a client needs as props, inside the authorised branch
 * only (app/schools/access/proposal.tsx, app/schools/mou/page.tsx). tests/board-brief.test.mjs and the e2e bundle check enforce it.
 */

/** The School Board & Partnership Brief, rendered only by the authorised branch of /schools/access. */
export const boardBrief = {
  title: "School Board & Partnership Brief",
  intro:
    "The commercial terms of a BSAH campus partnership, for principals, trustees and board members: what the host school provides, what BSAH deploys, and the volume-linked revenue share.",
  slabs: [
    { name: "Slab I — Foundation", cadets: "Up to 75 active cadets", school: 25, bsah: 75, note: "100% OpEx & fleet covered", cap: false },
    { name: "Slab II — Flagship", cadets: "76+ active cadets", school: 30, bsah: 70, note: "100% OpEx & fleet covered", cap: true },
  ],
  /** Active cadets at which Slab II begins. */
  slabTwoFrom: 76,
  /** What a slab's school percentage is a share of (the slab table's wording). */
  shareOf: "of net monthly tuition pool",
  host: [
    "An earmarked on-campus riding arena",
    "An initial 6 modular stalls, scalable to 12–16",
    "A tack and feed room",
    "Groom quarters",
    "Initial utilities",
  ],
  bsah: [
    "Trained horses",
    "Certified riding gear",
    "Ex-cavalry coaches",
    "Grooms",
    "Veterinary care",
    "4-tier insurance",
    "Recurring utilities",
  ],
  basis:
    "Calculated strictly on net collected base tuition (₹12,500 per cadet a month, collected in advance by the 5th of each month), excluding applicable GST and the one-time mandatory ₹5,000 Cadet Welcome Kit.",
  caveat: "Illustrative. Final terms are set by the signed MOU after a site survey, safety review and due diligence.",
};

/** The school's share of net monthly tuition for a number of active cadets (Slab I up to 75, Slab II from 76). */
export const schoolSharePct = (activeCadets: number) => (activeCadets >= boardBrief.slabTwoFrom ? 30 : 25);

/** The MOU's commercial clauses (2–4). `{capex}` and `{cadets}` are filled in by `mouDraft` (lib/content/mou.ts). */
export type MouTerms = { school: string; bsah: string; revenue: string };

export const mouTerms: MouTerms = {
  school:
    "Provides an earmarked on-campus riding arena, an initial 6 modular stalls (scalable to 12–16), a tack and feed room, groom quarters and initial utilities (indicative cost {capex}), and promotes the programme to its students.",
  bsah: "Deploys trained horses, certified gear, ex-cavalry coaches, grooms, veterinary care, 4-tier insurance and recurring utilities, and runs admissions, billing and the parent app.",
  revenue:
    "BSAH pays the School 25% of the net monthly tuition pool while the campus has up to 75 active cadets, and 30% from 76 active cadets, calculated on net collected base tuition (excluding GST and the Cadet Welcome Kit), for an expected {cadets} cadets at full enrolment.",
};
