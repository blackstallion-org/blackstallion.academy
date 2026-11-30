import { inr, priceLabel, total } from "./pricing";

/**
 * Reel 13 · Command AI. Scripted answers today (keyword match); a live model
 * replaces `answer()` when Supabase and the AI route land. Logged questions go to command_ai_logs.
 * The first four entries are the quick-action query matrix (Directive 04 §3).
 *
 * 29 Nov 2026 (founder's "48-hour launch sprint" directive): the seven base questions (tuition, the Welcome Kit, the two-tier school
 * share, ages 6–17, safety, STPCI/EFI pathways, Inaugural Assembly Showcases) come first, then the directive's ten high-intent
 * questions, verbatim except that the Passport answer uses the site's 15 pillars. Exact revenue-share slabs, host-school obligations
 * and build costs are no longer answered in public: they live in the School Board & Partnership Brief (/schools/access).
 */

export type Entry = { id: string; ask: string; /** The full question a quick-action chip submits. */ query?: string; keywords: string[]; answer: string };

export const knowledge: Entry[] = [
  {
    id: "fees",
    ask: "What does it cost a parent?",
    keywords: ["fee", "fees", "cost", "price", "tuition", "pay", "gst", "upi", "plan", "monthly"],
    answer:
      `One plan, Core Cadets: ${priceLabel.core} a month (${inr(total.monthly)} with 18% GST), three sessions a week plus skill-at-arms and STPCI registration. The mandatory Cadet Welcome Kit is ${priceLabel.kit} (${inr(total.kit)}), paid once. The first month with the kit comes to ${inr(total.firstMonth)}. Online payment, including UPI Autopay, is being set up; no payment is taken on this website yet.`,
  },
  {
    id: "kit",
    ask: "What is the Welcome Kit?",
    keywords: ["kit", "welcome", "uniform", "tunic", "helmet", "boots", "gear", "one-time"],
    answer:
      `The Cadet Welcome Kit is mandatory and paid once: ${priceLabel.kit} (${inr(total.kit)}). It holds the Bandhgala tunic, helmet, boots and the handcrafted Sovereign Passport, sized at the assessment ride.`,
  },
  {
    id: "capex",
    ask: "How does the school revenue share work?",
    query: "What is the financial model for partner school boards?",
    keywords: ["roi", "payback", "return", "revenue", "share", "earn", "income", "capex", "financial", "model", "fund", "slab", "tier", "tiers"],
    answer:
      "It is a two-tier, volume-linked share. The partner school provides the earmarked riding area and its setup; BSAH runs the programme; and the school receives a share of net collected base tuition that steps up as its number of active cadets grows. The exact slabs, the host-school specification and the yield calculator are set out in the School Board & Partnership Brief, which principals and trustees can open with a board access code (request one at /schools/access). The MOU sets the final terms.",
  },
  {
    id: "age",
    ask: "What age groups do you take?",
    keywords: ["age", "ages", "old", "year", "years", "young", "start", "join", "enrol", "enroll", "admission"],
    answer:
      "Cadets from 6 to 17. They are grouped by riding readiness alongside age and school batch, and every cadet starts as a Squire on the ground, with or without riding experience.",
  },
  {
    id: "insurance",
    ask: "Insurance & safety record",
    query: "What is the safety record for mounted lance drills?",
    keywords: ["insurance", "insured", "cover", "accident", "liability", "safety", "safe", "injury", "injuries", "helmet", "fall", "record", "lancer"],
    answer:
      "BSAH describes certified helmets for every mounted minute, impact-reduction vests for jumping and lance work, and an ex-cavalry supervisor on every mounted drill. Training-hour totals, injury records and insurance cover are not published yet: the figures and the policy documents are being confirmed, and nothing is shown until they are.",
  },
  {
    id: "stpci",
    ask: "STPCI & EFI pathways",
    query: "Is this program officially recognized for competitions?",
    keywords: ["stpci", "accredit", "recognised", "recognized", "sanction", "official", "council", "federation", "efi", "pathway"],
    answer:
      "The School Tent Pegging Council of India (STPCI) is the governing council in the BSAH structure. The intended process: every session's milestones are logged in the cadet's Sovereign Passport, and that record is what the council reviews for registration and competition eligibility; cadets who reach competitive readiness can follow the Equestrian Federation of India (EFI) pathway. Official recognition, registration terms and Governor's Cup eligibility are being confirmed and will be published with documentation; passport logging is planned, not yet live.",
  },
  {
    id: "showcase",
    ask: "What is an Inaugural Assembly Showcase?",
    keywords: ["assembly", "showcase", "inaugural", "launch", "demonstration", "demo", "opening"],
    answer:
      "When a partner campus opens its programme, BSAH can stage an Inaugural Assembly Showcase for the school: a mounted demonstration by the instructors and horses in front of students, parents and the board, introducing the ranks and the syllabus. The format and date are agreed with each school.",
  },
  {
    id: "beginners",
    ask: "What happens if a cadet has zero prior riding experience or is afraid of large animals?",
    keywords: ["afraid", "fear", "scared", "nervous", "never ridden", "no experience", "zero", "first time", "beginner", "beginners", "experience"],
    answer:
      "Beginners start from ground level, learning how horses think, communicate, and move safely, before ever mounting. Cadets are built on calm, steady school-master horses using step-by-step progressions so confidence is built gradually without fear.",
  },
  {
    id: "grouping",
    ask: "How are cadets grouped: by age, school grade, or riding skill?",
    keywords: ["grouped", "group", "groups", "grade", "skill", "level", "batch", "readiness", "class size"],
    answer:
      "Cadets are grouped by riding readiness alongside age and school batch schedules so younger beginners are not rushed and more experienced riders are not held back.",
  },
  {
    id: "weather",
    ask: "What happens if it rains, gets too hot, or a session is cancelled?",
    keywords: ["rain", "rains", "weather", "hot", "heat", "monsoon", "cancel", "cancelled", "canceled", "reschedule"],
    answer:
      "Outdoor arena sessions follow strict weather and equine-welfare judgment. When weather or ground conditions do not allow mounted work, sessions shift to stable stewardship, tack care, groundwork, or theory, or are rescheduled according to academy policy.",
  },
  {
    id: "welfare",
    ask: "How is horse welfare protected so horses are not overworked?",
    keywords: ["welfare", "overwork", "overworked", "rest", "cruel", "cruelty", "tired", "workload", "hoof", "health"],
    answer:
      "Every horse has structured rest intervals, daily health and hoof checks, and a strict cap on working hours and batch loads so horses remain healthy, calm, and responsive.",
  },
  {
    id: "character",
    ask: "Why does BSAH emphasize character and self-control alongside riding?",
    keywords: ["character", "self-control", "discipline", "calm", "values", "why", "academics", "confidence"],
    answer:
      "A horse reacts immediately to tension, impatience, or unclear signals. Learning to stay calm, breathe steadily, and take responsibility in the arena builds self-command that carries straight into academics and everyday life.",
  },
  {
    id: "passport",
    ask: "How does the Sovereign Cadet Passport work?",
    keywords: ["passport", "sovereign passport", "record", "progress", "feedback", "milestone", "milestones"],
    answer:
      "Each cadet's Sovereign Passport tracks ranks, session milestones, instructor feedback, and the 15 pillars, giving cadets a physical record of growth and parents clear visibility into their progress.",
  },
  {
    id: "host",
    ask: "What does a school need to provide to host a BSAH program?",
    keywords: ["host", "provide", "school need", "campus", "requirements", "space", "stabling", "infrastructure", "land"],
    answer:
      "Partner schools provide the designated on-campus riding area, modular stabling and utility setup, and scheduling coordination, while BSAH supplies the horses, ex-cavalry/certified instructors, grooms, riding gear, curriculum, and operational management.",
  },
  {
    id: "camps",
    ask: "Are there extra programs like summer camps, tent pegging, or specialized sessions?",
    keywords: ["camp", "camps", "summer", "holiday", "tent pegging", "special", "specialized", "extra", "programs", "programmes"],
    answer:
      "Yes. Beyond regular term training, eligible cadets and campuses can access structured holiday and summer leadership camps, tent pegging pathways, and specialized sessions depending on readiness and campus schedule.",
  },
  {
    id: "syllabus",
    ask: "What is the difference between recreational riding and BSAH's syllabus model?",
    keywords: ["recreational", "difference", "joy ride", "pony ride", "syllabus", "structured", "four-level", "levels"],
    answer:
      "Recreational rides are one-off or unstructured outings. BSAH runs a defined four-level syllabus with rank progression, safety standards, character evaluation, and clear milestones from first steps to competitive readiness.",
  },
  {
    id: "meeting",
    ask: "How can a school principal or trustee schedule a meeting or showcase?",
    keywords: ["principal", "trustee", "meeting", "schedule a", "briefing", "board", "contact", "partnership", "partner"],
    answer:
      "Schools can request a private briefing or campus showcase directly through the School Partnership / Contact path (partners@blackstallion.academy or contact@blackstallion.academy) to review site feasibility, timelines, and partnership terms.",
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
      "BSAH's faculty recruitment pipeline targets retired Indian Army Remount & Veterinary Corps (RVC) personnel, 61st Cavalry JCOs and NCOs, NCC Equestrian Wings and regional equestrian federations across Rajasthan, Punjab, Haryana and Telangana. These are recruitment sources, not confirmed affiliations; no individual is named until appointed. The planned staffing per hub is a chief instructor and a stable master, with daily rounds by an equine veterinarian.",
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
    keywords: ["horse", "horses", "marwari", "kathiawari", "stallion", "fleet", "breed"],
    answer:
      "The planned fleet: indigenous Marwari and Kathiawari stallions, each microchipped (ISO 11784), vet-checked daily, with each cadet assigned a stallion for the long term. Fleet numbers on the site are sample figures.",
  },
  {
    id: "tournaments",
    ask: "How do schools compete?",
    keywords: ["tournament", "compete", "competition", "cup", "governor", "league", "circuit"],
    answer:
      "Partner schools will compete on the STPCI interscholastic circuit in three qualifying disciplines: tent pegging (individual and squad), timed barrel and gymkhana equitation, and the ground-to-mounted archery pathway. The inaugural season's fixtures, starting with the Sovereign Governor's Cup on the Zone 01 Hyderabad circuit, are announcing soon.",
  },
  {
    id: "verify",
    ask: "How can a university verify a cadet?",
    keywords: ["verify", "verification", "credential", "university", "admissions", "diploma"],
    answer:
      "Every cadet's passport carries a code like BSAH-2026-HYD-042. Entering it at /verify shows the sealed record: rank, riding hours, hub, EFI registration and milestones. Nothing private is shown.",
  },
];

/** The home desk's questions: the seven base questions, then the founder's ten (29 Nov 2026). */
export const homeQuestions = knowledge.slice(0, 17).map((e) => e.ask);

export const fallback =
  "There is no published answer to that question yet. Try one of the suggested questions, or email the Office of the Chairman at contact@blackstallion.academy.";

export function answer(query: string): Entry | null {
  const q = query.toLowerCase();
  let best: { e: Entry; score: number } | null = null;
  for (const e of knowledge) {
    const score = e.keywords.reduce((s, k) => (q.includes(k) ? s + k.length : s), 0);
    if (score > 0 && (!best || score > best.score)) best = { e, score };
  }
  return best?.e ?? null;
}
