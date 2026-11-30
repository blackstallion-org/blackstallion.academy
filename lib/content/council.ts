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
  ctas: [
    { label: "Fixtures and honours", href: "/tournaments" },
    { label: "The cadet's competitive pathway", href: "/cadets#pathway" },
  ],
};
