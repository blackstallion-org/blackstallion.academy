import { asset } from "./asset";

/**
 * Editorial photography galleries (14 Nov 2026, owner's brief): photographs of Marwari horses from the owner's folder
 * "real marwari horse images" (123 files, used with the photographers' permission as confirmed by the owner), audited and
 * distributed by theme across ten pages, one composition per page (the /legend strip was removed on 14 Nov 2026 at the owner's request), no photograph used twice.
 *
 * Audit, by environment and subject:
 * - palaces, havelis and carved doors (Rajasthan architecture): home, about (the /schools arcade was removed on 16 Nov 2026;
 *   its files stay in public/ for now; the Five Doors gallery that showed five of them left /schools on 29 Nov 2026)
 * - studio portraits on carpets and painted backdrops: fleet
 * - movement: gallop, trot, rearing in dust: science (the body at work), tournaments (speed)
 * - training ground, horses on the lead in fields: curriculum
 * - stable, tack and saddlery: safety
 * - quiet pairs, mare and foal, the elder and his horse: formerly legend (removed 17 Nov 2026, owner)
 * - adornment and the horsemen of Marwar: about
 * Left out: three collages, two screen captures with app icons, one exact duplicate, and frames already close to a chosen one.
 *
 * Files: public/images/marwari-editorial/<page>-NN.webp. Marked photographs found in the 15 Nov 2026 image audit were replaced
 * by original AI-generated editorial plates with the same published dimensions; their names end in `-original`. Remaining
 * third-party photographs retain the existing gallery attribution line and the full list in `photographers` below.
 * None of these photographs shows the academy, its horses, staff or cadets, and no caption says so.
 */
export type EditorialPhoto = { src: string; width: number; height: number; alt: string; title: string; note?: string; focus?: string };

export type EditorialLayout = "folio" | "studbook" | "anatomy" | "band" | "cascade" | "pair" | "plate";

export type EditorialGallery = {
  id: string;
  layout: EditorialLayout;
  label: string;
  inscription: string;
  voice: string;
  lede: string;
  photos: EditorialPhoto[];
  /** The line under the grid (photographers' permission and similar); omitted where the owner asked for none. */
  credit?: string;
};

const f = (name: string, width: number, height: number, title: string, alt: string, note?: string, focus?: string): EditorialPhoto => ({
  src: asset(`/images/marwari-editorial/${name}.webp`),
  width,
  height,
  title,
  alt,
  note,
  focus,
});

const PERMISSION = "Photographs of Marwari horses, used with the photographers' permission.";

export const photographers = [
  "Ekaterina Druz (equine-photo.net)",
  "Edyta Trojańska-Koch (equine-photo.com)",
  "Wojtek Kwiatkowski",
  "Hafner Photography",
  "van Alderen",
  "Gill Photography",
  "and other photographers in Rajasthan and Gujarat",
];

export const editorialGalleries = {
  home: {
    id: "royal-folio",
    layout: "folio",
    label: "The royal folio",
    inscription: "Bred for",
    voice: "the courts of Rajasthan.",
    lede: "For centuries the Marwari stood at palace gates and carved doors: proud, alert and impossibly elegant. A few portraits of the breed at home.",
    photos: [
      f("home-01-original", 1300, 867, "Before the chhatri", "A dark bay Marwari stands square in a sandy courtyard before a domed sandstone pavilion in golden haze."),
      f("home-03", 922, 1152, "The jharokha", "A black Marwari in gold coin jewellery stands before a carved stone lattice window."),
      f("home-04", 1350, 1800, "At the haveli door", "A black Marwari waits in the carved doorway of a painted haveli."),
      f("home-02-original", 1300, 949, "The carved gate", "A black Marwari with a jewelled neckband stands before a richly carved wooden door."),
      f("home-05", 1152, 1152, "Ochre and gold", "A black Marwari steps out against an ochre wall, a silver and gold collar at its throat."),
    ],
    credit: `${PERMISSION} Including Hafner Photography.`,
  },
  fleet: {
    id: "studbook-portraits",
    layout: "studbook",
    label: "Portraits of the breed",
    inscription: "Every one",
    voice: "a face you remember.",
    lede: "Studio portraits made on old carpets: the blaze, the lyre ears, the bright, wary eye. Photographs of the breed, not of the academy's own stallions.",
    photos: [
      // Owner, 29 Nov 2026: "Tassels of red", "Night and day", "Turquoise" (carpet cutouts) and "On green" removed.
      f("fleet-04", 1080, 1346, "The long blaze", "A dark bay Marwari with a long white blaze, close against a gold carpet."),
      f("fleet-05", 1080, 1346, "Piebald", "A black-and-white Marwari tosses its mane against a patterned carpet."),
      f("fleet-06", 1080, 1346, "In white", "A white Marwari faces the camera, ears curved inward, against a carpet."),
    ],
    credit: PERMISSION,
  },
  science: {
    id: "body-in-motion",
    layout: "anatomy",
    label: "The body at work",
    inscription: "Every stride",
    voice: "is an engine.",
    lede: "Muscle, bone and breath in motion: the same mechanics a cadet learns to feel through the saddle.",
    // Saddle & Audit directives (30 Nov 2026: What the Saddle Does §01.2, Navigation & Cross-Chapter Audit Part 02.1): the riderless
    // horses become cadets working with their horses. Generated in Gemini from session 3's prompts (docs/reference/generation/
    // GEMINI_MANUAL_PROMPTS.md 22–26), cadets in the navy uniform, helmets on when mounted.
    photos: [
      f("science-cadet-01", 1024, 1024, "Lift", "A cadet in a navy jacket and black helmet rises to the trot on a black Marwari in a sand arena, its foreleg lifting through golden dust."),
      f("science-cadet-02", 896, 1200, "The eye", "A helmeted cadet stands at a black Marwari's head, the horse's dark eye and silver bridle beside the cadet's calm face."),
      f("science-cadet-03", 1024, 1024, "Extension", "A cadet sits tall in the trot as a black Marwari extends along the rail past a pink sandstone wall."),
      f("science-cadet-04", 1024, 1024, "Drive", "A cadet canters a black Marwari straight toward the camera through drifting arena dust, hands even on the reins."),
      f("science-cadet-05", 1024, 1024, "Turn", "A cadet on foot leads a black Marwari on a loose rein along a dusty track before green trees."),
    ],
  },
  /* /safety "Care before every ride": the five generated stable stills and their disclaimer were removed on 29 Nov 2026 (founder's
     Chapter 10 directive); the section is now components/sections/safety/StableCare.tsx (content: stableCare in academy.ts). */
  /* /tournaments "Ground covered at a gallop" (speed band) removed 17 Nov 2026 (owner). Two of its photographs now open the /about desert plate. */
  curriculum: {
    id: "training-ground",
    layout: "cascade",
    label: "The training ground",
    inscription: "Lesson",
    voice: "by lesson.",
    lede: "Ground work comes before the saddle: standing square, walking on the lead, waiting. Patience is the first rank.",
    photos: [
      // 1 Dec 2026 (owner: "these images are irrelevant… students"): cadets with their horses, generated from the 1 Dec Gemini pack
      // (docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md 02–07), so the third-party credit line no longer applies here.
      f("curriculum-cadet-01", 1024, 1024, "On the lead", "A cadet in the navy jacket and black helmet leads a black Marwari across a sand arena in low morning sun."),
      f("curriculum-cadet-02", 896, 1200, "Waiting", "A helmeted cadet stands quietly at a black Marwari's head in a dim stable yard, the lead rope slack."),
      f("curriculum-cadet-03", 1024, 1024, "Square", "A cadet sits tall on a black Marwari halted square in an arena, an open-sided stable behind."),
      f("curriculum-cadet-04", 1024, 1024, "In the field", "A helmeted cadet rides a bay Marwari at a walk across a wide dusty ground at dawn, trees in the haze behind."),
      f("curriculum-cadet-05", 896, 1200, "Presented", "A cadet presents a black Marwari to an instructor in olive khaki at a stable door."),
      f("curriculum-cadet-06", 896, 1200, "Attention", "A line of cadets stands at attention beside their horses in a sandstone stable yard."),
    ],
  },
  /* /legend "Trust · Gentle by nature" (the quiet pairs: mare and foal, nose to nose, an old friend, stillness, evening) removed
     17 Nov 2026 (owner). Its five files, public/images/marwari-editorial/parents-01..05, stay on disk, unused. */
  /* 17 Nov 2026 (owner: "wedding horse, put the desert horse images; this text doesn't suit here, make it light"): the jewellery
     and wedding-finery photographs are gone; the plate is now the Marwari in its own country, the Thar, in plain words. */
  about: {
    id: "desert-plate",
    layout: "plate",
    label: "The Thar",
    inscription: "Born",
    voice: "of the desert.",
    lede: "The Marwari comes from the sand country of Rajasthan. Heat and distance shaped a light-footed, hardy horse.",
    photos: [
      f("legend-07-original", 1300, 867, "Dust at dusk", "A dark Marwari plunges forward through a cloud of golden dust at sunset."),
      f("tournaments-02", 1350, 1800, "Through the haze", "A bay Marwari gallops across a dusty field, light behind it."),
      f("about-desert-03", 1024, 688, "The dunes", "A bay Marwari walks along a dune crest in the Thar at sunset."),
      f("about-desert-04", 1350, 896, "Evening", "A bay Marwari stands in desert scrub, the sun low behind it."),
      // Owner, 29 Nov 2026 (Chapter 15 directive): the flat dusk frame is replaced by a crisp, warm golden-hour portrait of a Marwari
      // and its handler, and the technical footnote under the grid is removed.
      { src: asset("/media/home-horseman.webp"), width: 1638, height: 2048, title: "A keeper of the breed", alt: "An elderly Marwar horseman in a white kurta and saffron turban rests his palm on the neck of a black Marwari stallion in a sandstone courtyard at sunrise.", focus: "50% 40%" },
    ],
  },
} satisfies Record<string, EditorialGallery>;

export type EditorialPage = keyof typeof editorialGalleries;
