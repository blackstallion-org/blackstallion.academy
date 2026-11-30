import type { RankId } from "./curriculum";
import type { HubSlug } from "./fleet";

/**
 * Sealed records (SAMPLE credentials, from the client docs, Blueprint R11), the inaugural circuit and its honours.
 * Field names match the Supabase tables (cadets, ranks_and_milestones, stpci_league_standings).
 */

export type Credential = {
  code: string;
  name: string;
  rank: RankId;
  rankName: string;
  hours: number;
  hub: HubSlug;
  hubName: string;
  efi: string | null;
  issued: string;
  seals: RankId[];
  milestones: { date: string; text: string }[];
};

export const credentials: Credential[] = [
  {
    code: "BSAH-2026-HYD-042", name: "Cadet Alpha", rank: "knight", rankName: "Cavalier", hours: 48,
    hub: "zone-01a-financial-district", hubName: "Zone 01A · Financial District Hub", efi: "SAMPLE-EFI-0001", issued: "2026-09-28",
    seals: ["squire", "rider", "knight"],
    milestones: [
      { date: "2026-03-14", text: "Seal I · Squire" },
      { date: "2026-05-30", text: "First independent canter" },
      { date: "2026-06-21", text: "Seal II · Outrider" },
      { date: "2026-08-09", text: "First peg carried at the gallop" },
      { date: "2026-09-28", text: "Seal III · Cavalier · National STPCI qualifier" },
    ],
  },
  {
    code: "BSAH-2026-HYD-017", name: "Cadet Bravo", rank: "knight", rankName: "Cavalier", hours: 36,
    hub: "zone-01b-begumpet", hubName: "Zone 01B · Begumpet, Jubilee Hills & Gachibowli Academic Axis", efi: "SAMPLE-EFI-0002", issued: "2026-09-12",
    seals: ["squire", "rider", "knight"],
    milestones: [
      { date: "2026-04-02", text: "Seal I · Squire" },
      { date: "2026-06-10", text: "Seal II · Outrider" },
      { date: "2026-08-23", text: "Mounted archery champion, league round 2" },
      { date: "2026-09-12", text: "Seal III · Cavalier" },
    ],
  },
  {
    code: "BSAH-2026-HYD-088", name: "Cadet Charlie", rank: "rider", rankName: "Outrider", hours: 24,
    hub: "zone-01b-begumpet", hubName: "Zone 01B · Begumpet Heritage Belt", efi: null, issued: "2026-09-05",
    seals: ["squire", "rider"],
    milestones: [
      { date: "2026-06-01", text: "Seal I · Squire" },
      { date: "2026-08-15", text: "Perfect canter score" },
      { date: "2026-09-05", text: "Seal II · Outrider" },
    ],
  },
];

export const credentialByCode = (code: string) =>
  credentials.find((c) => c.code.toLowerCase() === decodeURIComponent(code).trim().toLowerCase());

/**
 * The inaugural circuit's three qualifying disciplines (Chapter 16 directive, 30 Nov 2026). They replace the sample STPCI standings:
 * the circuit has not run yet, so no points, positions or results are published.
 */
export const qualifyingDisciplines = [
  { n: "01", title: "Interscholastic Tent Pegging (Individual & Squad)", line: "Precision lance control, straight-line gallop discipline, and clean peg carry under STPCI safety rules." },
  { n: "02", title: "Timed Barrel & Gymkhana Equitation", line: "Agile corner balance, clean rein transitions, and controlled pace through technical arena patterns." },
  { n: "03", title: "Ground & Mounted Archery Pathway", line: "Breath stillness, posture alignment, and calm focus progressed safely from ground range to moving mount." },
] as const;

/**
 * The inaugural season's fixtures (Chapter 16 directive, 30 Nov 2026). No dates and no open entries until STPCI announces each
 * fixture; the order of the day on each fixture page is indicative.
 */
export type Tournament = {
  slug: string;
  name: string;
  window: "Inaugural season";
  zone: string;
  format: string;
  ages: string;
  status: "announcing";
  events: string[];
  schedule: { time: string; item: string }[];
  image: "tournCrowd" | "schoolArenaNight" | "tournCup";
};

export const fixtureStatusLabel: Record<Tournament["status"], string> = { announcing: "Announcing soon" };

export const tournaments: Tournament[] = [
  {
    slug: "governors-cup", name: "Sovereign Governor's Cup", window: "Inaugural season",
    zone: "Zone 01 · Hyderabad Circuit", format: "National qualifier", ages: "Under-14 · Under-18", status: "announcing", image: "tournCrowd",
    events: ["Tent pegging, individual", "Tent pegging, team of four", "Barrel racing", "Mounted archery exhibition"],
    schedule: [
      { time: "07:00", item: "Vet inspection and horse draw" },
      { time: "08:30", item: "Opening parade of hubs" },
      { time: "09:00", item: "Tent pegging, individual rounds" },
      { time: "12:30", item: "Barrel racing" },
      { time: "15:00", item: "Team tent pegging final" },
      { time: "17:00", item: "Governor's Cup presentation" },
    ],
  },
  {
    slug: "hyderabad-interschool", name: "Hyderabad Interschool Tent Pegging Meet", window: "Inaugural season",
    zone: "Zone 01 · Hyderabad Circuit", format: "League round", ages: "Under-16", status: "announcing", image: "schoolArenaNight",
    events: ["Tent pegging, lance", "Mounted target (pellet)", "Ring tilting"],
    schedule: [
      { time: "15:30", item: "Vet inspection" },
      { time: "16:30", item: "Lance rounds under lights" },
      { time: "18:30", item: "Mounted target" },
      { time: "19:30", item: "Results" },
    ],
  },
  {
    slug: "junior-lancers", name: "Junior Lancers Invitational", window: "Inaugural season",
    zone: "Pan-India Qualifying Hubs", format: "Invitational", ages: "Under-14", status: "announcing", image: "tournCup",
    events: ["Walk-trot tent pegging", "Pole bending", "Mounted archery demonstration"],
    schedule: [
      { time: "08:00", item: "Horse draw and warm-up" },
      { time: "09:00", item: "Walk-trot tent pegging" },
      { time: "11:00", item: "Pole bending" },
      { time: "12:30", item: "Presentation" },
    ],
  },
];

/** Fixture addresses before the inaugural-season rewrite; next.config.mjs redirects them. */
export const retiredTournamentSlugs: Record<string, string> = {
  "governors-cup-2026": "governors-cup",
  "hyderabad-interschool-2026": "hyderabad-interschool",
  "junior-lancers-2027": "junior-lancers",
};

export const tournamentBySlug = (slug: string) => tournaments.find((t) => t.slug === slug);

/** The Governor's Laurels: the three honours awaiting their inaugural recipients (Chapter 16 directive, 30 Nov 2026). No winners yet. */
export const laurels = [
  { title: "The Governor’s Cup (Perpetual School Shield)", line: "Awarded to the top-scoring partner school delegation across precision tent pegging and equitation." },
  { title: "The Sovereign Archer’s Laurel", line: "Recognising composite accuracy, calm breath control, and posture in interscholastic archery." },
  { title: "Best Young Rider & Horsemanship Medal", line: "Presented to the cadet demonstrating exemplary equine welfare, turnout, and arena discipline." },
] as const;
