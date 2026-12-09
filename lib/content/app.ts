import { classSegments, pillars, ranks } from "./curriculum";

/**
 * The Sovereign App & Portal · Chapter 11, The Guardian (founder's launch directive, part 03, 29 Nov 2026). The copy is the directive's, with the site's
 * own facts where they differ (four ranks, Squire to Sovereign Cadet; the 15 pillars). The phone screens are SAMPLE DATA: the
 * app is being built, and no real cadet, parent or session appears here.
 */
export const app = {
  inscription: "The Sovereign App",
  voice: "clarity in every session.",
  intro: "Bridging the arena and home, so parents see real progress, cadets track their earned milestones, and instructors keep every ride structured and accountable.",
  /** The short block on the home page (Touchpoint 1). */
  home: {
    inscription: "After every session,",
    voice: "everyone aligned.",
    body: "Parents see attendance, milestones and the instructor's note the same day; cadets see their rank grow; instructors keep every ride on the record.",
    cta: "See the Sovereign App",
  },
  pillars: [
    { n: "01", who: "For Parents", title: "Live Visibility & Peace of Mind", body: "Session attendance, schedule updates, safety milestones, and clear visibility into your child's steady progression rather than guesswork." },
    { n: "02", who: "For Cadets", title: "Ranks, Passport & Milestones", body: "Track rank advancement (Squire to Sovereign Cadet), skill check-offs, and character growth alongside the physical Sovereign Passport." },
    { n: "03", who: "For Arena & Ops", title: "Structured Discipline", body: "Organized batch scheduling, horse care and rest tracking (strictly capped daily workloads), and consistent evaluation across every session." },
  ],
  /** Lane 5 (8 Dec 2026): honest status, no store links. There is no update-email list: the lead form only replies to an
   *  enquiry (its privacy purpose), so families are told how they will hear instead of being asked to sign up. */
  status: "Coming soon",
  availability: "The app is being built and is not in the App Store or Google Play yet. When it opens, enrolled families are invited from their academy account; nothing needs to be downloaded before then. The phone below shows how the screens are planned; no real cadet appears in it.",
  /** What the app will do, in plain words (shown under the title). */
  willDo: [
    "Show parents each session's attendance and the instructor's note on the same day.",
    "Track a cadet's rank, skill check-offs and milestones alongside the printed Sovereign Passport.",
    "Keep batch schedules, horse rest and workloads on one record for the arena team.",
  ],
  questions: "Questions about the app: parents@blackstallion.academy",
};

const rider = ranks[1];
const next = ranks[2];

/** The three phone screens (SAMPLE DATA). */
export const appScreens = [
  {
    id: "parent",
    tab: "Parent View",
    title: "Today · Twilight Batch",
    rows: [
      { k: "Attendance", v: "Present · 03:45 PM" },
      { k: "Next session", v: "Thursday · 03:45 PM" },
      { k: "Safety milestone", v: "Helmet & vest check passed" },
      { k: "Sessions this term", v: "14 of 36" },
    ],
    note: { label: "Instructor's note", text: "Calm hands at the trot today. Next: canter transitions on the long rein." },
  },
  {
    id: "rank",
    tab: "Cadet Rank",
    title: `${rider.name} · Rank ${rider.numeral} of IV`,
    rows: rider.pillars.map((n, i) => ({ k: `Pillar ${n}`, v: `${pillars.find((p) => p.n === n)?.name ?? ""}${i < 2 ? " ✓" : " · in progress"}` })),
    note: { label: "Next rank", text: `${next.name}: ${next.short.toLowerCase()}. Sealed in the Sovereign Passport.` },
  },
  {
    id: "log",
    tab: "Session Log",
    title: "Session 14 · 45 minutes",
    rows: classSegments.map((s) => ({ k: `${s.from}–${s.to} min`, v: s.title })),
    note: { label: "Grades & horse care", text: "Riding 7 · Ground 8 · Stable 9 (of 10). Horse rested after one batch; daily workload within the cap." },
  },
] as const;
