import { entity } from "./site";

/**
 * /stpci · The Council (Act II directive, 29 Nov 2026): the School Tent Pegging Council of India's own page, filed under
 * Chapter 16 · The Circuit. Every line restates what the site already says about the council (lib/content/chapters.ts
 * `hallPathway`, lib/content/home.ts `circuitBand`, lib/content/command.ts "stpci", lib/content/academy.ts `house.council`);
 * nothing here adds a claim about recognition or affiliation.
 */
export const council = {
  name: entity.council,
  short: entity.councilShort,
  inscription: "The council",
  voice: "of the circuit.",
  intro: `The ${entity.council} (${entity.councilShort}) is the governing council in the BSAH structure. It governs the interscholastic circuit: tent pegging, barrel racing and mounted archery between India’s schools.`,
  duties: {
    label: "What the council does",
    items: [
      { title: "Governs the circuit", line: "The interscholastic circuit runs under the council: its zones, its fixtures and the honours published on The Circuit." },
      { title: "Reads the record", line: "The intended process: every session’s milestones are logged in the cadet’s Sovereign Passport, and that record is what the council reviews for registration and competition eligibility." },
      { title: "Opens the federation pathway", line: "Cadets who reach competitive readiness can follow the Equestrian Federation of India (EFI) pathway." },
    ],
  },
  pathway: {
    label: "The federation pathway",
    inscription: "From the school arena",
    voice: "to the federation.",
    stages: [
      { n: "01", title: "The school arena", line: "Intra-school mounted meets: parades and flatwork inside each partner campus, judged on seat, aids and turnout." },
      { n: "02", title: "The STPCI circuit", line: "Regional qualifiers and national interscholastic tent pegging championships, where cadets carry their school’s name." },
      { n: "03", title: "The EFI pathway", line: "For cadets who reach competitive readiness: the route onward under the Equestrian Federation of India." },
    ],
  },
  /** The charter block under the hero of /tournaments (Chapter 16 directive, 30 Nov 2026, verbatim). /tournaments is where the circuit
   * and its council are introduced together; /stpci keeps the council's duties and the federation pathway. */
  charter: {
    label: "The governing council",
    heading: `${entity.council} (${entity.councilShort})`,
    body: `Headquartered in Hyderabad, Telangana, the ${entity.council} (${entity.councilShort}) is the sanctioning body governing interscholastic cavalry sport, safety standards, arena rules, and cadet rank progression across partner school campuses. Every fixture, technical official, equine welfare check, and championship laurel on the circuit operates under ${entity.councilShort}’s unified rulebook—bridging India’s martial horsemanship heritage with structured, age-appropriate school competition.`,
    link: { label: "The council in full", href: "/stpci" },
  },
  /**
   * The Tent Pegging Revival (chairman's Master Update Document, Dec 2026, §3). The introduction, the comparison and the three
   * audience blocks are the brief's copy, with its unsourced figures reworded as true statements (user's decision, 18 Dec 2026):
   * "99% of Indian school families" → "most school families"; "lose students after 6–12 months" → "many riders drift away once the
   * basics are learned"; "hundreds of cadets per school" → "cadets across schools"; "certified instructors" → "instructors trained
   * in the academy's method". The two spoken scripts and the "why it works commercially" framing are internal
   * (docs/reference/stpci-scripts.md), not on this page.
   */
  revival: {
    label: "Tent pegging training in India",
    inscription: "The rebirth of India's",
    voice: "royal cavalry sport.",
    intro: [
      "For decades, equestrian sport in modern India has been reduced to a narrow circle—with polo dominating headlines while tent pegging, India's own ancient cavalry discipline, remained hidden within regimental grounds and rural arenas. At The Black Stallion Academy of Horsemanship (BSAH) and the School Tent Pegging Council of India (STPCI), we are reversing that silence from the ground up.",
      "Every young rider who steps into our stirrups follows a clear, purposeful path: first mastering balance, seat, and calm command of the horse, and then advancing into tent pegging—a discipline that demands razor focus, courage, split-second timing, and total harmony between rider and mount. By bringing structured training directly to schools across India and uniting cadets under an organized inter-school championship circuit, we are restoring India's royal cavalry sport to its rightful place in the hands of a new generation.",
    ],
    compare: {
      label: "Polo and tent pegging",
      inscription: "One horse.",
      voice: "One rider. One lance.",
      lede: "Many riding programmes lose their riders once a child has learned to walk, trot and canter in circles, because nothing comes next. Polo needs strings of horses, large turf grounds and budgets beyond most school families. Tent pegging gives every cadet a clear, martial-grade goal that needs one horse, one rider and one lance, and can be practised safely on a school ground.",
      columns: ["Polo", "Tent pegging (Nezabazi)"] as const,
      rows: [
        { topic: "Heritage", polo: "Associated largely with exclusive club culture and high-cost turf estates.", pegging: "India's own historic royal cavalry sport—tested in battle and preserved by cavalry regiments." },
        { topic: "What it needs", polo: "Multi-horse strings per player and very large playing grounds.", pegging: "One horse, one rider, one lance—and it can be practised safely on a standard school ground." },
        { topic: "Who can take part", polo: "Its cost keeps most school families out.", pegging: "It can grow across schools nationwide, and gives riders a clear sporting goal after the basics." },
      ],
    },
    audiences: {
      label: "Who it is for",
      blocks: [
        {
          id: "schools",
          tab: "For schools",
          title: "Beyond basic riding: a clear path to mastery",
          body: "Most school riding programmes stop at basic arena laps—leaving students wondering what comes next. Our 48-week Sovereign Cadet curriculum gives students a true sporting horizon. Once cadets build foundational horsemanship, they progress into tent pegging—India's historic royal cavalry sport—competing under the School Tent Pegging Council of India (STPCI) with age-graded safety standards, instructors trained in the academy's method, and structured inter-school tournaments. Your students don't just learn to sit on a horse; they carry forward a living Indian martial tradition.",
        },
        {
          id: "cadets",
          tab: "For cadets",
          title: "A real competitive horizon",
          body: "First you master balance, seat, and calm control in the saddle—then you advance into tent pegging. It is a sport of sharp focus, steady nerve, timing, and true partnership with your horse. Instead of riding endless circles, you train toward a real competitive horizon, advancing from your school arena into structured STPCI inter-school championships.",
        },
        {
          id: "parents",
          tab: "For parents & principals",
          title: "Progressive, age-graded safety",
          body: "Every cadet progresses step by step under strict, age-graded safety standards. Before ever attempting competition runs, students master balance, seat, and calm control of the horse—advancing through blunt and foam-tipped practice targets before progressing to regulation pegs. Your child develops posture, composure, courage, and lifelong discipline in a structured, supervised environment.",
        },
      ],
    },
  },
  ctas: [
    { label: "Fixtures and honours", href: "/tournaments" },
    { label: "The cadet's competitive pathway", href: "/cadets#pathway" },
  ],
};
