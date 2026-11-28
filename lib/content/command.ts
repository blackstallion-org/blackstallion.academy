import { inr, price, priceLabel } from "./pricing";
import { tiers } from "./schools";

/**
 * The Command Terminal. Scripted answers today (keyword match); a live model
 * replaces `answer()` when Supabase and the AI route land. Logged questions go to command_ai_logs.
 * The first seven entries are the owner's Q&A bank (28 Nov 2026); they are the home page's quick questions.
 */

export type Entry = { id: string; ask: string; /** The full question a quick-action chip submits. */ query?: string; keywords: string[]; answer: string };

export const knowledge: Entry[] = [
  /* The Command Terminal Q&A bank (owner's blueprint, 28 Nov 2026, Section 4B): verbatim, and first, so they win ties. */
  {
    id: "fees",
    ask: "Fees & the Welcome Kit",
    query: "What is the fee structure and what does the Welcome Kit include?",
    keywords: ["fee", "fees", "cost", "price", "tuition", "pay", "gst", "upi", "plan", "kit", "welcome", "structure"],
    answer:
      `Monthly cadet tuition is ${priceLabel.core} (billed in advance at the start of each month), paired with a one-time mandatory ${inr(price.kit)} Sovereign Welcome Kit. The kit equips each cadet with their personal ASTM/SEI-certified safety helmet, heeled riding boots, reinforced riding gloves, schooling whip, blazer crest brooch, 32-page Sovereign Cadet Passport, and 64-page Sovereign Cadet Handbook.`,
  },
  {
    id: "capex",
    ask: "School partnership & revenue share",
    query: "How does the school partnership and revenue share work?",
    keywords: ["roi", "payback", "return", "revenue", "share", "earn", "income", "capex", "financial", "model", "fund", "partnership", "partner"],
    answer:
      "Partner schools allocate the earmarked campus riding arena, initial 6 modular stalls (scalable to 12–16 stalls with enrollment), tack/feed room, and groom quarters. BSAH deploys trained school-master horses, ex-cavalry/certified instructors, grooms, safety gear, 4-tier insurance, and recurring stable utilities. Partner institutions receive a transparent two-tier share of Net Collected Base Tuition: 25% up to 75 active cadets, and 30% for 76+ active cadets.",
  },
  {
    id: "insurance",
    ask: "Safety for beginners",
    query: "Is horse riding safe for beginners and younger school students?",
    keywords: ["insurance", "insured", "cover", "accident", "liability", "safety", "safe", "injury", "injuries", "helmet", "fall", "record", "beginner", "beginners", "younger"],
    answer:
      "Yes. Safety precedes ego at BSAH. Cadets start on calm, temperament-tested school-master horses inside enclosed arenas under ex-cavalry instructor supervision, wearing mandatory certified helmets, 1-inch heeled boots, and gloves, backed by 4-tier institutional insurance.",
  },
  {
    id: "age",
    ask: "Ages & grades",
    query: "Which age groups and grades can enroll?",
    keywords: ["age", "ages", "old", "grade", "grades", "start", "join", "enrol", "enroll", "admission", "batch"],
    answer:
      "Our 4-Level Cadet Syllabus is structured for school students aged 6 to 17 (Grades 1 through 12), grouped into age- and skill-appropriate batches of 4 to 6 cadets per arena session.",
  },
  {
    id: "tournaments",
    ask: "Competitions & national pathways",
    query: "What competitions and national pathways can cadets qualify for?",
    keywords: ["tournament", "compete", "competition", "competitions", "cup", "governor", "league", "circuit", "tent pegging", "pathway", "national", "championship"],
    answer:
      "As cadets advance through Squire, Outrider, Cavalier, and Sovereign Cadet ranks, they qualify for intra-school mounted meets and regional/national interscholastic championships aligned with the School Tent Pegging Council of India (STPCI) and Equestrian Federation of India (EFI).",
  },
  {
    id: "parents",
    ask: "Tracking progress & safety",
    query: "How do parents track their child's progress and safety?",
    keywords: ["parent", "parents", "track", "progress", "portal", "attendance", "report", "app", "telemetry"],
    answer:
      "Parents receive digital session attendance, rank progression milestones, and 15-pillar character evaluations via the Sovereign Parent Portal, alongside physical instructor stamps and weekly notes inside their child's Sovereign Cadet Passport.",
  },
  {
    id: "showcase",
    ask: "Inaugural showcase & bootcamps",
    query: "Can our school host an Inaugural Assembly Demo or Summer Bootcamp?",
    keywords: ["demo", "showcase", "inaugural", "assembly", "bootcamp", "summer", "clinic", "clinics", "weekend", "host"],
    answer:
      "Yes. Every new campus partnership launches with a live Inaugural Assembly Horsemanship Showcase for students and parents, plus structured seasonal Summer Leadership Bootcamps and specialized early-morning, evening, and weekend clinics.",
  },
  /* Further answers, kept in line with the bank above. */
  {
    id: "stpci",
    ask: "STPCI accreditation",
    query: "Is this program officially recognized for competitions?",
    keywords: ["stpci", "accredit", "recognised", "recognized", "sanction", "official", "council", "federation", "efi"],
    answer:
      "The School Tent Pegging Council of India (STPCI) is the governing council in the BSAH structure, and BSAH's competitive pathway is aligned with STPCI and the Equestrian Federation of India (EFI). Every session's milestones are logged in the cadet's Sovereign Passport, and that record is what the council reviews for registration and competition eligibility.",
  },
  {
    id: "timings",
    ask: "Curriculum & class timings",
    query: "How do riding sessions fit into academic schedules?",
    keywords: ["timing", "timings", "schedule", "academic", "class", "clash", "school hours", "batches", "when"],
    answer:
      "Sessions are planned for non-academic buffer windows using the 45-minute military session protocol (10 minutes ground protocol and tack inspection, 15 minutes core riding and biomechanical alignment, 10 minutes skill-at-arms, 10 minutes dismount, care and digital logging): Dawn Patrol at 06:15 AM, Twilight Batch at 03:45 PM and Sunset Command at 04:45 PM, with the Weekend Circuit on Saturday and Sunday mornings. Final batch times are set against each campus's own timetable before launch.",
  },
  {
    id: "faculty",
    ask: "Who are the instructors?",
    keywords: ["instructor", "faculty", "coach", "teacher", "army", "rvc", "ncc", "cavalry", "61st"],
    answer:
      "Instruction is led by retired Indian Army Cavalry / RVC veterans and certified coaches who enforce punctuality, turnout, and zero-ego accountability. Each hub has a chief instructor and a stable master, with daily rounds by an equine veterinarian.",
  },
  {
    id: "tiers",
    ask: "What do the three hub tiers include?",
    keywords: ["tier", "tiers", "standard", "signature", "royal", "pavilion", "stables", "acre", "land", "build"],
    answer: tiers.map((t) => `${t.name}: ${t.includes.join(", ")}, ${t.acres}, ${t.cadets} cadets (indicative ${t.capexLabel}).`).join(" "),
  },
  {
    id: "curriculum",
    ask: "How does the curriculum work?",
    keywords: ["curriculum", "rank", "ranks", "pillar", "pillars", "squire", "outrider", "cavalier", "sovereign", "session", "syllabus"],
    answer:
      "Four ranks (Squire, Outrider, Cavalier, Sovereign Cadet) and the 15-Pillar Character Map: nine foundations of horsemanship, four BSAH tactical disciplines, and two character pillars (stoic composure and breath regulation; equine stewardship). A session is 45 minutes, and every session evaluates the 15 leadership traits, recorded in the Sovereign Cadet Passport.",
  },
  {
    id: "horses",
    ask: "Which horses do cadets ride?",
    keywords: ["horse", "horses", "marwari", "kathiawari", "stallion", "fleet", "breed", "school-master"],
    answer:
      "Cadets start on calm, temperament-tested school-master horses, and progress to indigenous Marwari and Kathiawari stallions, each microchipped (ISO 11784) and vet-checked daily. Fleet numbers on the site are sample figures.",
  },
  {
    id: "verify",
    ask: "How can a university verify a cadet?",
    keywords: ["verify", "verification", "passport", "credential", "university", "admissions", "diploma"],
    answer:
      "Every cadet's passport carries a code like BSAH-2026-HYD-042. Entering it at /verify shows the sealed record: rank, riding hours, hub, EFI registration and milestones. Nothing private is shown.",
  },
];

/** The seven questions the home page's Command Terminal offers first (owner's blueprint, Section 7). */
export const homeQuestions = knowledge.slice(0, 7);

export const fallback =
  "This demo has no scripted answer for that question, and questions are not saved. Try one of the suggested questions, or email the Office of the Chairman.";

export function answer(query: string): Entry | null {
  const q = query.toLowerCase();
  let best: { e: Entry; score: number } | null = null;
  for (const e of knowledge) {
    const score = e.keywords.reduce((s, k) => (q.includes(k) ? s + k.length : s), 0);
    if (score > 0 && (!best || score > best.score)) best = { e, score };
  }
  return best?.e ?? null;
}
