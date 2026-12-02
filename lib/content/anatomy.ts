/**
 * Reel 02 · The Instrument: Specimen Plate 02, the conformation study on the stallion studio film (home Instrument and /anatomy).
 *
 * 29 Nov 2026 (founder's "3D Model Fixes & Conformation Study" directive): seven points, head to tail, with the directive's exact
 * copy. Chest & shoulder and hocks & hindquarters are new; the former "Reins" point and the /anatomy long panel (metric, trait,
 * equine-science layers) are retired, and the ears card no longer carries the trial citation. Wording stays inside the claims ledger
 * (Blueprint Part 9): "about a hundred" pelvic moves, "deep core, back and inner-thigh muscles", "upright, stacked posture",
 * "low impact on knees and ankles". Folklore sits only in `legend`, which the card labels as told.
 */

/** A point on the plate film (public/video/stallion-plate-hd.mp4: the owner's 1080p clip cropped to 1596 x 1080, horse facing left). */
export type Hotspot = {
  id: string;
  /** Position on the film, in % of its width and height (re-measured 29 Nov 2026 on the 1080p film, which frames the horse about 7% larger). */
  film: { x: number; y: number };
};

/**
 * The six home pins (owner's blueprint, 28 Nov 2026) and a seventh, the fetlock and hoof, for the full seven-point study on
 * /anatomy (owner's directive, 29 Nov 2026). Equine biomechanics blended with horsemanship discipline. `short` is the
 * owner's wording, verbatim. Film positions measured on the stallion-plate-hd frame (horse facing left).
 */
export const hotspots: Hotspot[] = [
  { id: "ears", film: { x: 28.0, y: 5.5 } },
  { id: "neck", film: { x: 39.0, y: 25.0 } },
  { id: "chest", film: { x: 37.0, y: 46.0 } },
  { id: "saddle", film: { x: 56.4, y: 33.5 } },
  { id: "flank", film: { x: 67.5, y: 50.0 } },
  { id: "hindquarters", film: { x: 75.0, y: 36.0 } },
  { id: "hoof", film: { x: 43.0, y: 94.5 } },
];

/** The card for one point: the part, what it teaches the rider, what it builds, and a legend, as told. `id` matches a `hotspots` id. */
export type InstrumentNode = {
  id: string;
  /** Label on the marker, the pill and the card header. */
  name: string;
  /** The named structure, shown beside the name on the card. */
  region?: string;
  title: string;
  anatomy: string;
  teaches: string;
  benefit: string;
  /** Folklore, told as such. */
  legend: string;
};

export const instrumentNodes: InstrumentNode[] = [
  {
    id: "ears", name: "Ears", region: "Auditory & emotional radar", title: "180° of Attention",
    anatomy: "Lyre-shaped ears that curve inward until the tips touch, and rotate up to 180° independently, each one on its own.",
    teaches: "A horse reads its rider's breathing and tension and answers it. The cadet learns to settle their own breath first, because the ears show at once when it has not.",
    benefit: "Composure, and the habit of noticing before reacting.",
    legend: "Marwar riders are said to have watched the ears at night, trusting them to turn toward ambushers in the dark.",
  },
  {
    // 2 Dec 2026: this card was keyed "poll" while its hotspot is "neck", so the second point had a pin and a pill but no card.
    id: "neck", name: "The Poll & Crest", region: "Balance & Softness", title: "Balance & Softness",
    anatomy: "The sensitive nerve junction behind the ears, and the arched crest of the neck.",
    teaches: "Responds to soft, elastic rein contact—never pulling or force.",
    benefit: "Soft hands and an upright, stacked carriage.",
    legend: "Stablemen in Marwar are said to have judged a horse's readiness by how it carried its neck.",
  },
  {
    id: "chest", name: "Chest & shoulder", region: "Cavalry engine & reach", title: "Courage in the Stride",
    anatomy: "The deep, muscular chest and long, sloped shoulder blade extending from the withers to the point of the shoulder, built to absorb ground shock and free the foreleg.",
    teaches: "A sloped shoulder gives the horse bold forward reach and agile turns, but only when the rider stays centered and never blocks the horse's front end with heavy hands.",
    benefit: "Fearless forward momentum, timing in transitions, and the trust to let power move freely beneath you.",
    legend: "Desert warhorses of Marwar were prized for broad chests that carried heavy armor across endless sand without losing breath.",
  },
  {
    id: "saddle", name: "Saddle spine", region: "Thoracic axis", title: "The Moving Floor",
    anatomy: "The thoracic spine under the saddle: the line of the back that carries each stride from the hindquarters forward into the rider's seat.",
    teaches: "At a walk the horse moves the rider's pelvis in three dimensions about a hundred times a minute, close to the pattern of human walking. The cadet learns to follow it with a soft, stacked spine instead of bracing against it.",
    benefit: "Works the deep core, back and inner-thigh muscles at a steady, moderate effort.",
    legend: "Rajput riders are said to have learned their seat bareback, until it never seemed to move.",
  },
  {
    id: "flank", name: "Flank", region: "Barrel & lateral sensitivity", title: "Legs That Steer",
    anatomy: "The side of the barrel just behind the girth, where the rider's lower leg rests, and the flank behind it. The skin and muscle here answer light leg pressure.",
    teaches: "Steering with the legs needs strong, quiet inner thighs and a still pelvis. Squeezing harder only stiffens the horse, so the cadet learns precision in place of force.",
    benefit: "Precision without force, from the deep core and inner-thigh muscles working together.",
    legend: "Marwar horses are said to have been trained to answer thigh pressure, so the rider's hands stayed free for the lance.",
  },
  {
    id: "hindquarters", name: "Hocks & hindquarters", region: "Propulsion & collection", title: "The Coiled Spring",
    anatomy: "The powerful muscular quarters and angular hock joints of the hind legs: the true engine that drives upward lift, balanced halts, and explosive acceleration.",
    teaches: "True control comes from engaging the hindquarters rather than pulling on the mouth. The cadet learns to channel energy from back to front into a poised, square halt.",
    benefit: "Self-restraint, cadence, and the discipline to govern high-speed movement with calm authority.",
    legend: "Cavalry commanders judged a stallion's battle worth by how cleanly it could coil its hocks to pivot on a coin.",
  },
  {
    id: "hoof", name: "Fetlock & hoof", region: "Suspension & ground contact", title: "Desert Feet",
    anatomy: "The fetlock joint flexes like a spring above a hard, upright hoof, and together they take each stride into the ground.",
    teaches: "Heels down, ankles soft: the rider absorbs the stride through the leg and keeps time with the horse's rhythm.",
    benefit: "Rhythm and timing, with low impact on knees and ankles.",
    legend: "Stories from Marwar say the horses crossed soft sand with no iron shoes at all.",
  },
];

/** One point of the plate: its pin, its card, and its 1-based place in the list. */
export type PlatePoint = { id: string; film: Hotspot["film"]; node: InstrumentNode; n: number; total: number };

/**
 * The points the plate shows, in order. The pill bar, the pins on the film and the card header all read their number from this
 * one list, so they cannot disagree (the owner saw a pill at 3/7 over a card at 4/7). A hotspot with no card is left out rather
 * than shown empty; tests/anatomy-plate.test.mjs fails if that ever happens to one of the seven.
 */
export function platePoints(only?: readonly string[]): PlatePoint[] {
  const shown = hotspots.flatMap((h) => {
    const node = instrumentNodes.find((n) => n.id === h.id);
    return node && (!only || only.includes(h.id)) ? [{ id: h.id, film: h.film, node }] : [];
  });
  return shown.map((p, i) => ({ ...p, n: i + 1, total: shown.length }));
}

export const nodeLabels = {
  anatomy: "The part",
  teaches: "What it teaches the rider",
  benefit: "What it builds",
  legend: "Legend, as told",
} as const;

export const breedStandard = [
  { k: "Origin", v: "Marwar, Rajasthan, India" },
  { k: "Height", v: "Stallions about 145–165 cm (roughly 14.1–16 hands); published averages vary" },
  { k: "Ears", v: "Medium, curving inward until the tips touch; each rotates up to ~180° independently" },
  { k: "Gait", v: "A natural ambling gait called the revaal" },
  { k: "Colours", v: "Most colours except white (white horses cannot be registered); grey is the most prized" },
  { k: "Temperament", v: "Brave, loyal, alert" },
  { k: "Registry", v: "Marwari Horse Society; government-authorised registration since 2009" },
  { k: "Status", v: "Not at risk" },
];

/** The closing strip on /anatomy, above the footer (owner's copy, 29 Nov 2026, verbatim). */
export const instrumentLessons = {
  title: "Three lessons from the Instrument",
  lessons: [
    { n: "01", name: "Calm mind", text: "A horse mirrors your nervous system before you ever touch the reins—stillness always precedes command." },
    { n: "02", name: "Balanced seat", text: "True stability comes from aligning ear, shoulder, hip, and heel with the horse’s motion—never from gripping or stiffness." },
    { n: "03", name: "Respectful contact", text: "Force creates resistance; a soft hand and clear leg aid turn five hundred kilograms of power into a willing partner." },
  ],
} as const;
