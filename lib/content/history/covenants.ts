/**
 * "Legend to Modern BSAH" covenant blocks (Chapter 05) and "History to Modern BSAH" bridge blocks (Chapter 06).
 * Owner's directives of 29 Nov 2026: the exact, unabridged copy, placed after each page's history and before
 * "Continue the lineage / More painted histories". Rendered by components/history-scroll/CovenantBlock.tsx.
 *
 * Claims to confirm before launch (owner's wording, kept as given): "ex-cavalry discipline", "the same four Sovereign ranks",
 * "STPCI and EFI championships", "certified arena safety".
 */

export type Covenant = {
  kicker: string;
  title: string;
  paragraphs: string[];
  cta: { label: string; href: string };
};

const ENROL = { label: "Enrol a cadet", href: "/contact?gate=parents" };
const SYLLABUS = { label: "Explore the 4-rank syllabus", href: "/curriculum" };
const MODERN = "The Modern Covenant · BSAH Arena Standard";
const LIVING = "The Living Lineage · BSAH Arena Standard";

export const covenants = {
  lakshmibai: {
    kicker: MODERN,
    title: "The Jhansi Mandate — For Every Female Cadet at BSAH",
    paragraphs: [
      "Before she was a queen in armour, Manikarnika was a young girl in Bithoor who refused to stand on the sidelines while boys trained in the arena. She mastered the saddle, the sword, and the reins until horsemanship became her second nature—and when history demanded courage, she rode at the front of her troops with unshakeable command.",
      "At The Black Stallion Academy of Horsemanship, every girl who steps into our stirrups inherits that exact standard. There is no “soft track” for female cadets at BSAH: girls and boys train side by side under ex-cavalry discipline, master the same 500-kilogram mounts, earn the same four Sovereign ranks, and compete on equal ground in STPCI and EFI championships. We do not teach girls to ride cautiously—we forge young women of poised authority, fearless balance, and sovereign self-command.",
    ],
    cta: ENROL,
  },
  pratap: {
    kicker: MODERN,
    title: "The Chetak Covenant — Trust Over Force at BSAH",
    paragraphs: [
      "Chetak did not leap across the gorge at Haldighati because of whip or spur—he gave everything because years of silent trust bound horse and rider into one mind. At BSAH, every cadet learns that true authority never comes from pulling harder on the reins or raising a voice. When a cadet governs their own breath, posture, and patience, a 500-kilogram stallion responds to a whisper.",
    ],
    cta: SYLLABUS,
  },
  alexander: {
    kicker: MODERN,
    title: "The Bucephalus Lesson — Stillness Conquers Fear",
    paragraphs: [
      "Stronger men failed to mount Bucephalus because they tried to break his spirit with force. Young Alexander simply noticed what frightened the horse—his own shadow—turned him toward the sun, and spoke softly until fear vanished. Every BSAH cadet begins with this same principle: observe before you act, regulate your own nervous system first, and lead through clarity rather than aggression.",
    ],
    cta: ENROL,
  },
  india: {
    kicker: LIVING,
    title: "From Ancient Indian Trails to the BSAH Arena",
    paragraphs: [
      "From the arid dunes of Marwar and the rugged Sahyadri hills to the historic polo grounds of Manipur and the cavalry charges at Haifa, horses in India have long shaped courage, endurance, and disciplined partnership. For centuries, indigenous horsemanship demanded more than physical bravery—it required deep respect for the animal’s nature, daily stewardship, and calm judgment under pressure.",
      "At The Black Stallion Academy of Horsemanship, cadets carry that living heritage forward—learning calm leadership, certified arena safety, and structured progression in the saddle. Every session honors the Indian cavalry tradition by turning young riders into composed, accountable leaders.",
    ],
    cta: SYLLABUS,
  },
  world: {
    kicker: LIVING,
    title: "Global Horsemanship, Grounded in Cadet Discipline",
    paragraphs: [
      "Across three thousand years and four continents—from Xenophon’s fourth-century counsel on patience and soft hands to classical riding halls in Vienna and the endurance of working mounts across the steppe—one universal truth has remained constant: a skilled rider governs themselves before ever guiding the horse.",
      "BSAH distills timeless global horsemanship wisdom into clear cadet ranks, disciplined daily routines, and measurable character growth—giving young riders an international standard of excellence rooted in Indian heritage.",
    ],
    cta: ENROL,
  },
} satisfies Record<string, Covenant>;
