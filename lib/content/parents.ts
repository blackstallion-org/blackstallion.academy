import type { MediaKey } from "./media";

/** Chapter 11 · The Guardian (/parents): the opening copy (Act II directive, 29 Nov 2026). */
export const parentsHero = {
  lead: "The BSAH Guardian App keeps you beside your child’s training: progress, attendance, milestones and session notes, shared the same day, and a direct line to the academy.",
  /** The directive's anchor line, verbatim, set directly beneath the lead. */
  anchor: "A parent should never have to guess what happens after the school bell rings—every session, safety check, and milestone belongs in clear view.",
};

export type GuardianWindow = {
  id: string;
  n: string;
  /** The window's name on the rail, e.g. "Arena Rail". */
  title: string;
  scene: string;
  image: MediaKey;
  alt: string;
  caption: string;
};

/**
 * The five windows into a cadet's day (Act II directive, 29 Nov 2026): one screen of scroll each, so the active window follows the
 * scroll in both directions (components/sections/parents/GuardianWindows.tsx). Window 04 shows the render of the 32-page passport.
 */
export const guardianWindows = {
  label: "Guardian perspective",
  inscription: "Five windows",
  voice: "into your child’s day.",
  /** The Sovereign App is this chapter's own sub-page (lib/content/site.ts `subpages`). */
  portal: { label: "Guardian portal", href: "/app" },
  windows: [
    {
      id: "rail",
      n: "01",
      title: "Arena Rail",
      scene: "Scene 01 · Pavilion vantage",
      image: "bgPavilion",
      alt: "Families watch a riding lesson from a shaded pavilion beside a school arena",
      caption: "Direct viewing deck along the arena perimeter. Watch your cadet establish cadence under the instructor's direct eye.",
    },
    {
      id: "notes",
      n: "02",
      title: "Same-Day Notes",
      scene: "Scene 02 · The session, written up",
      image: "safetyInstructor",
      alt: "A former cavalry instructor fastening a cadet's helmet",
      caption: "Every session, safety observation and progress note is documented by the instructor and shared with you in the BSAH app the same day.",
    },
    {
      id: "archive",
      n: "03",
      title: "Ten-Second Archive",
      scene: "Scene 03 · Progression archive",
      image: "cadetRohan",
      alt: "A cadet at the canter in a progression session",
      caption: "Every canter without stirrups and lead transition logged with biomechanical overlays and delivered to your portal.",
    },
    {
      id: "passport",
      n: "04",
      title: "Sealed Passport",
      scene: "Scene 04 · Sovereign ledger",
      image: "passportCover",
      alt: "The 32-page Sovereign Cadet Passport in navy leather, stamped in gold foil with the academy crest",
      caption: "Full record of hours, discipline merits, and sealed rank stamps verified by ex-cavalry instructors and academy standards.",
    },
    {
      id: "helmet",
      n: "05",
      title: "Helmet First",
      scene: "Scene 05 · Kit before the saddle",
      image: "safetyKit",
      alt: "A riding helmet and leather riding gloves on a wooden bench under a lantern",
      caption: "A certified, properly fitted helmet and riding gloves, checked by an instructor before every mount.",
    },
  ] satisfies GuardianWindow[],
};
