import type { MediaKey } from "./media";

/**
 * The home page: the executive lobby. Since 28 Nov 2026 (owner's Site Architectural Cleanup blueprint) it is exactly eight
 * sections: hero, the BSAH difference, the stallion, the three doors, the passport and ranks, the interschool circuit, the
 * Command Terminal, and the closing call to action. Everything else lives on its own chapter.
 */

export const hero = {
  badge: "Governed by the School Tent Pegging Council of India",
  frames: [
    { inscription: "We do not teach", voice: "children to ride." },
    { inscription: "We forge them", voice: "to lead." },
  ],
  /** The doctrine as one statement (two sentences, read together). */
  statement: ["We do not teach children to ride.", "We forge them to lead."],
  /** The line over the doctrine (owner's hero copy, 27 Nov 2026). */
  quote: "Five hundred kilograms of living power teaches what no classroom can: stillness commands strength.",
  sub: "A structured, syllabus-driven equestrian and character academy for premier schools—combining horsemanship, ex-cavalry discipline, and STPCI/EFI competitive pathways.",
  /** The second paragraph under the doctrine. */
  audience: "Built for ambitious young cadets, reassuring for safety-first parents, and engineered as a turnkey leadership and sporting asset for partner schools—where every session turns nervous energy into calm authority.",
  ctas: [
    { label: "Watch the Legend", href: "/legend" },
    { label: "Find Your Campus", href: "/schools#hubs" },
  ],
  /** The three pillars under the buttons (owner's hero copy, 27 Nov 2026). The stats strip (and its revenue-share figure) was removed on 28 Nov 2026. */
  pillars: [
    { n: "01", title: "The Horse", text: "Trained school-masters, Marwari heritage, and ethical welfare at every step." },
    { n: "02", title: "The Riding", text: "Four progressive cadet ranks from first balance to interscholastic tent pegging." },
    { n: "03", title: "The Self", text: "Composure under pressure, breath control, and accountability that carry beyond the arena." },
  ],
  /** One line for each of the three audiences. */
  forWhom: [
    { who: "For cadets", text: "Earn your rank, master your balance, and carry a calm head into every arena." },
    { who: "For parents", text: "Certified safety gear, trained school mounts, ex-cavalry supervision, and clear progress tracking." },
    { who: "For schools", text: "A prestigious on-campus leadership program with zero operational headache and competitive STPCI/EFI pathways." },
  ],
  /** SAMPLE live figures. */
  ticker: ["BSAH National Command (demo data)", "Hours logged 14,800 (sample)", "Canter transitions passed 342 (sample)", "Active stallions 21 (sample)", "Hubs live 3 (sample)", "Next: Governor's Cup · inaugural season"],
};

export const instrument = {
  label: "The Marwari stallion",
  inscription: "Equine biomechanics.",
  voice: "Horsemanship discipline.",
  body: "Seven points on a living Marwari, head to hoof, each one a lesson in the saddle. Choose a point to look closer, or open the full-screen anatomy explorer.",
  /** 29 Nov 2026 (founder's "3D Model Fixes & Conformation Study" directive): the seven points, shared with /anatomy. */
  points: ["ears", "neck", "chest", "saddle", "flank", "hindquarters", "hoof"],
  cta: { label: "Open the full-screen anatomy explorer", href: "/anatomy" },
};

/** §2 The BSAH difference (owner's blueprint, 28 Nov 2026): why BSAH is a syllabus-driven institution, not a riding club. */
export const difference = {
  label: "Why we exist",
  inscription: "Not a recreational riding club.",
  voice: "A character crucible.",
  columns: [
    { n: "01", title: "Syllabus Over Joyrides", text: "Structured 4-rank progression (Squire → Outrider → Cavalier → Sovereign Cadet) with measurable technical milestones, arena geometry, and flatwork mastery." },
    { n: "02", title: "Ex-Military Cavalry Discipline", text: "Instruction led by retired Indian Army Cavalry / RVC veterans and certified coaches who enforce punctuality, turnout, and zero-ego accountability." },
    { n: "03", title: "Measured Character Growth", text: "Every session evaluates 15 leadership traits—from Stoic composure and breath regulation to equine stewardship—recorded in the Sovereign Cadet Passport." },
  ],
};

/** §5 The Sovereign Cadet Passport and the four ranks (owner's blueprint, 28 Nov 2026). Rank text lives in curriculum.ts. */
export const passport = {
  label: "The Sovereign Cadet Passport",
  inscription: "Four ranks.",
  voice: "One sealed passport.",
  body: "Every stamp is earned in the arena. The 32-page Sovereign Cadet Passport records each rank, each session and each of the fifteen pillars, and travels with the cadet from the first walk to the interschool team.",
  kitTitle: "The Sovereign Welcome Kit",
  cta: { label: "See the passport and the kit", href: "/cadets" },
};

/** §6 Interschool competitions and the STPCI / EFI pathway (owner's blueprint, 28 Nov 2026). */
export const circuitBand = {
  label: "STPCI · EFI pathway",
  inscription: "From campus arena",
  voice: "to national interscholastic glory.",
  body: "BSAH transforms horsemanship into a varsity school sport aligned with the School Tent Pegging Council of India (STPCI) and Equestrian Federation of India (EFI). Cadets compete in intra-school mounted parades, regional flatwork qualifiers, and national interschool Tent Pegging championships—bringing trophies, visiting dignitaries, and flagship sporting prestige directly to partner campuses.",
  stages: ["Intra-school mounted parades", "Regional flatwork qualifiers", "National interschool Tent Pegging championships"],
  cta: { label: "The Circuit: STPCI & interschool championships", href: "/tournaments" },
};

export const schoolsTeaser = {
  inscription: "Your campus",
  voice: "becomes a citadel.",
  // 29 Nov 2026 (founder's launch directive): no revenue-share figures in public; the terms are in the gated board brief.
  body: "The school builds the arena; BSAH brings the programme, the training and the management, and shares the tuition with the school.",
};

export const command = {
  inscription: "Ask the",
  voice: "command terminal.",
  /** How many of the home desk's questions show before "All questions" (the list is `homeQuestions` in command.ts). */
  visibleChips: 7,
};

export const finale = {
  inscription: "The arena is open.",
  voice: "Your cadet's legacy begins today.",
  ctas: [
    { label: "Enrol a Cadet", href: "/contact?gate=parents" },
    { label: "Partner Your Campus", href: "/contact?gate=schools" },
    { label: "Schedule an Inaugural Showcase", href: "/contact?gate=audit" },
  ],
};

/** Atelier moodboard: the academy's materials and colours (art direction, not a claim). */
export const atelier = {
  label: "The house palette",
  inscription: "Leather, brass,",
  voice: "and the horse.",
  body: "Every colour on this site comes from the stable: ivory linen, parchment, saddle leather, chestnut coats and the charcoal of a stall at night.",
  tiles: [
    { key: "journalReins" as MediaKey, slot: "a" },
    { key: "eye" as MediaKey, slot: "b" },
    { key: "legendChetak" as MediaKey, slot: "c" },
    { key: "rearing" as MediaKey, slot: "d" },
    { key: "cadetRohan" as MediaKey, slot: "e" },
  ],
  /** Brand colours (tokens in app/globals.css). */
  swatches: [
    { name: "Ivory", className: "bg-ivory" },
    { name: "Leather", className: "bg-leather" },
    { name: "Charcoal", className: "bg-charcoal" },
    { name: "Chestnut", className: "bg-chestnut" },
    { name: "Caramel", className: "bg-caramel" },
  ],
};

