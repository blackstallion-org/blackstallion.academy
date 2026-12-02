import { asset } from "./asset";

/**
 * The two hub chapters made by merging pages (owner's directive, 29 Nov 2026): Chapter 05 · Icons of Valour (three stories)
 * and Chapter 06 · Horses of India & The World (two histories). Each story keeps its own page; the hub introduces them.
 */
export type HubStory = { href: string; title: string; kicker: string; blurb: string; image: string; alt: string };

export const iconsOfValour = {
  route: "/icons-of-valour",
  title: "Icons of Valour",
  description: "A unified tribute to legendary warhorses and their riders: Pratap & Chetak, Rani Lakshmibai, and Alexander & Bucephalus.",
  inscription: "Icons",
  voice: "of valour.",
  lede: "Three riders, three horses, one covenant: a rider who governs their own temper, and a horse that lends its courage. Each story is told in full, painted, chapter by chapter.",
  stories: [
    {
      href: "/story/pratap-chetak",
      title: "Pratap & Chetak",
      kicker: "Mewar · 1576",
      blurb: "Six chapters, painted: the bond, Haldighati in 1576, and the legend of one final leap.",
      image: asset("/images/history/pratap/poster.webp"),
      alt: "A painted Rajput king on a grey warhorse, in the style of a Mewar miniature.",
    },
    {
      href: "/story/rani-lakshmibai",
      title: "Rani Lakshmibai",
      kicker: "Jhansi · 1858",
      blurb: "Four chapters, painted: the queen who rode out of a besieged fort.",
      image: asset("/images/history/lakshmibai/poster.webp"),
      alt: "A painted queen on horseback riding out of a fort, sword raised.",
    },
    {
      href: "/story/alexander-bucephalus",
      title: "Alexander & Bucephalus",
      kicker: "Macedon · the Hydaspes",
      blurb: "Twelve mosaic rooms: a boy, a horse no one could ride, and a city named for it on the Hydaspes.",
      image: asset("/images/story/alexander-bucephalus/alexander-and-bucephalus-portrait.png"),
      alt: "A mosaic portrait of Alexander beside the black horse Bucephalus.",
    },
  ] satisfies HubStory[],
};

export const horsesOfIndiaAndTheWorld = {
  route: "/horses-of-india-and-the-world",
  title: "Horses of India & The World",
  description: "India's indigenous cavalry breeds, the Marwari and the Kathiawari, beside the classical equestrian traditions of the world.",
  inscription: "Horses of India",
  voice: "& the world.",
  lede: "India's indigenous cavalry horses, the Marwari of the Thar and the Kathiawari of Saurashtra, set beside the classical equestrian traditions that rode with every civilisation.",
  breeds: [
    { name: "Marwari", line: "Bred by the Rathores of Marwar for the Thar: hardy, high-necked, with lyre ears that curve until the tips meet, and the smooth revaal amble." },
    { name: "Kathiawari", line: "From the Kathiawar peninsula of Gujarat: a close cousin with the same inward-curving ears, bred for endurance and agility in hot, dry country." },
  ],
  stories: [
    {
      href: "/history/india",
      title: "Horses of India",
      kicker: "Eight centuries · one lineage",
      blurb: "From Shalihotra to Haifa: the horses that carried a subcontinent.",
      image: asset("/images/history/india/poster.webp"),
      alt: "A painted procession of Indian cavalry horses.",
    },
    {
      href: "/history/world",
      title: "Horses of the World",
      kicker: "Silk roads · iron roads",
      blurb: "Xenophon to the Western Front: the horse beside every civilisation.",
      image: asset("/images/history/world/poster.webp"),
      alt: "A painted frieze of horses from many civilisations.",
    },
  ] satisfies HubStory[],
  /**
   * The horse roads into India (owner, 1 Dec 2026: "historic old type of image… Arabian horses travelling to India"): an antique chart
   * drawn in code (components/sections/chapters/TradeRouteMap.tsx) so every name is spelled right. Trade history only, in the words
   * the site already uses: the Ain-i-Akbari's horses from Arabia (lib/content/desert-ancestry.ts) and the Mughal imports through
   * Kabul and Qandahar (lib/content/history/india.ts). Routes are indicative; no borders are drawn.
   */
  roads: {
    label: "The horse roads into India",
    inscription: "Over the sea,",
    voice: "over the passes.",
    lede: "For centuries fine horses reached India two ways: by dhow across the Arabian Sea to the ports of Sindh and Gujarat, and by caravan over the passes through Kabul and Qandahar. In the Thar, Marwar bred its own.",
    routes: [
      { key: "sea", name: "The sea road", line: "Arab and Persian merchants shipped horses from the Arabian coast to India's western ports." },
      { key: "land", name: "The mountain road", line: "Caravans brought horses from Persia and Central Asia over the passes into the plains." },
      { key: "thar", name: "The desert stud", line: "In Marwar the Rathores bred the Marwari for the Thar." },
    ],
    note: "Chart drawn for this page · routes indicative, no borders",
  },
};

/** A short scene added to a chapter by the 29 Nov 2026 directive: a label, a two-voice headline, a paragraph, items, a link. */
export type ChapterNoteContent = {
  id: string;
  label: string;
  inscription: string;
  voice: string;
  body: string;
  /** An item's title becomes a link when it has `href`. */
  items: { title: string; line: string; href?: string }[];
  cta?: { label: string; href: string };
  /** A crest beside the label that links on, e.g. the STPCI council's seal to /stpci (Act II directive, 29 Nov 2026). */
  badge?: { image: string; alt: string; label: string; href: string };
};

/** Chapter 12 · The Hall of Valour: the competitive pathway. */
export const hallPathway: ChapterNoteContent = {
  id: "pathway",
  label: "The competitive pathway",
  inscription: "From the school arena",
  voice: "to the national circuit.",
  body: "BSAH turns horsemanship into a varsity school sport aligned with the School Tent Pegging Council of India (STPCI) and the Equestrian Federation of India (EFI). Cadets earn their colours in the arena and carry their school's name onto the interscholastic circuit.",
  items: [
    { title: "Intra-school mounted meets", line: "Parades and flatwork meets inside each partner campus, judged on seat, aids and turnout." },
    { title: "Varsity colours", line: "Awarded to cadets who represent their school: earned by rank, conduct and attendance, never bought." },
    { title: "STPCI & EFI championships", line: "Regional qualifiers and national interscholastic Tent Pegging championships for Sovereign Cadet teams.", href: "/stpci" },
  ],
  cta: { label: "The Circuit: hubs and fixtures", href: "/tournaments" },
  badge: { image: "/brand/stpci-medal.webp", alt: "", label: "The Council · STPCI", href: "/stpci" },
};

/** Chapter 16 · The Circuit: showcases and bootcamps. */
export const circuitEvents: ChapterNoteContent = {
  id: "showcases",
  label: "Showcases & bootcamps",
  inscription: "Every new campus",
  voice: "opens with a showcase.",
  body: "Every new campus partnership launches with a live Inaugural Assembly Horsemanship Showcase for students and parents, followed through the year by structured seasonal programmes.",
  items: [
    { title: "Inaugural Assembly Horsemanship Showcase", line: "A live demonstration at the school assembly: the horses, the drills, and the cadets' first rank." },
    { title: "Summer Leadership Bootcamps", line: "Structured seasonal camps in horsemanship, composure and stable duty." },
    { title: "Clinics", line: "Specialised early-morning, evening and weekend clinics at the metropolitan school hubs." },
  ],
  cta: { label: "Schedule an inaugural showcase", href: "/contact?gate=audit" },
};

/** Chapter 15 · The Director: instructional leadership. */
export const directorLeadership: ChapterNoteContent = {
  id: "leadership",
  label: "Instructional leadership",
  inscription: "Ex-cavalry",
  voice: "command in the arena.",
  body: "Instruction is led by retired Indian Army Cavalry / RVC veterans and certified coaches who enforce punctuality, turnout, and zero-ego accountability, under the mandate the Founder & Executive Chairman sets for the academy.",
  items: [
    { title: "The chief instructor", line: "Leads every hub's syllabus, the safety SOP and rank assessments." },
    { title: "The stable master", line: "Runs the fleet's daily care, workload and the stable log." },
    { title: "The equine veterinarian", line: "Daily rounds for every horse: temperature, eyes, gait and hooves." },
  ],
};

/** Chapter 03 · The 3D Monument: the way to the seven-point stallion study. */
export const monumentStudy: ChapterNoteContent = {
  id: "study",
  label: "The stallion study",
  inscription: "Seven points.",
  voice: "One living stallion.",
  body: "Beside the bronze: a high-resolution study of a living Marwari, seven points of conformation and horsemanship, from the curving ears to the fetlock and hoof.",
  items: [
    { title: "Ears · Neck · Chest & Shoulder", line: "Alertness, softness of contact, and the courage of the forward stride." },
    { title: "Saddle spine · Flank", line: "Seat alignment on the plumb line, and the leg aid with the breath." },
    { title: "Hocks & Hindquarters · Fetlock & Hoof", line: "The engine of collection, and the rhythm of the desert foot." },
  ],
  cta: { label: "Open the seven-point study", href: "/anatomy#study" },
};
