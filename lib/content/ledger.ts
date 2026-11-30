/**
 * Chapter 17 · The Sovereign Ledger (/sovereign-ledger). Founder's unified directive for Chapters 17 & 18 (30 Nov 2026), verbatim:
 * the institutional record of how BSAH keeps its horses, its cadets, its arenas and its school partnerships. No winners or sample
 * records, and no commercial terms in public: those stay in the gated School Board & Partnership Brief (lib/content/board-terms.ts).
 */
export const ledgerHero = {
  inscription: "The sovereign ledger",
  voice: "Where every horse, every hour, and every standard is on record.",
  sub: "Progress in horsemanship is never a vague promise—it is written down. The Sovereign Ledger governs how BSAH tracks equine welfare, ISO 11784 studbook identity, cadet progression, and institutional school partnerships across India.",
  ctas: [
    { label: "Open the board brief", href: "/schools/access" },
    { label: "Request a board access code", href: "/schools/access#request-code" },
  ],
  note: "School Board & Partnership Brief · for principals, trustees and board members",
} as const;

export const ledgerPillars = {
  label: "The four pillars",
  inscription: "Four pillars",
  voice: "on the record.",
  items: [
    { n: "01", title: "Equine & Studbook Record", line: "Every academy mount is registered with verifiable lineage details, ISO 11784 microchip identification, daily feed and hydration logs, veterinary checkups, and strict session workload caps so no horse is overworked." },
    { n: "02", title: "Cadet Progression & Ranks", line: "Cadet milestones are earned—not handed out. From ground horsemanship, tack care, and seat balance to tent pegging, barrel work, and mounted archery under STPCI rules, every step reflects demonstrated skill and composure." },
    { n: "03", title: "Arena & Safety Governance", line: "Every partner campus operates under written safety SOPs, helmet and tack inspections before mounting, heat-aware scheduling, and ex-cavalry instructional oversight led by the Chief Instructor and Stable Master." },
    { n: "04", title: "Gated School Board Brief", line: "For school boards, principals, and trustees: commercial partnership terms, revenue-share slabs, yield modeling, and draft MOU frameworks are strictly confidential and unlocked only with a verified Board Access Code.", href: "/schools/access" },
  ],
} as const;

export const ledgerBridge = {
  inscription: "Bring the brief",
  voice: "to your board.",
  body: "One access code opens the brief for your board: the revenue-share terms, who provides what, the yield calculator, the concept plan and a draft MOU.",
  ctas: [
    { label: "School Board & Partnership Brief", href: "/schools/access" },
    { label: "Schedule an inaugural showcase", href: "/contact?gate=audit" },
    { label: "The Citadel: the campus model", href: "/schools" },
  ],
} as const;
