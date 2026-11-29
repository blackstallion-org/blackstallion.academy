/**
 * Reel 02 · The Instrument. Hotspots are placed on the studio film (`film`, below); `x`/`y` belonged to the retired 2D archive
 * plate (removed 16 Nov 2026) and are kept only for older callers.
 */

export type Hotspot = {
  id: string;
  name: string;
  title: string;
  short: string;
  trains: string;
  /** HUD telemetry metric (Directive 04 §2). */
  metric: string;
  x: number;
  y: number;
  /** Position on the plate film (public/video/stallion-plate-2811.mp4, 1064 x 720, horse facing left; re-measured 26 Nov 2026 for the owner's new stallion film): % of its width and height. */
  film: { x: number; y: number };
  layers: { equine: string; rider: string; builds: string; legend: string };
};

export const hotspots: Hotspot[] = [
  {
    id: "ears", name: "Ears", title: "180° of Attention", x: 71, y: 10, film: { x: 27.7, y: 6.3 }, metric: "180° Independent Acoustic Swivel",
    short: "The lyre-shaped ears swivel independently toward sound and movement. A horse that is listening is a horse that is paying attention, and its ears show it first.", trains: "Composure & Active Environmental Reading",
    layers: {
      equine: "Lyre-shaped ears rotate up to ~180° independently, each tracking its own sound.",
      rider: "Your breathing and tension are felt by the horse; they force the cadet into total physical stillness and emotional composure.",
      builds: "Emotional self-governance",
      legend: "Riders trusted the ears to point toward danger in the dark.",
    },
  },
  {
    id: "neck", name: "Neck", title: "The Crest", x: 62, y: 19, film: { x: 39.9, y: 25.0 }, metric: "Cervical Biomechanical Lever",
    short: "High-carried and muscularly dense, the neck is a dynamic counterweight across shifting sand, teaching subtle balance shifts over brute force.", trains: "Poise & Dynamic Weight Distribution",
    layers: {
      equine: "High-carried, arching and muscularly dense: a dynamic counterweight engineered for rapid weight shifts across shifting dunes.",
      rider: "A level, soft neck asks for a level rider: head stacked over spine.",
      builds: "Carriage and presence",
      legend: "Stablemen judged a horse's readiness by how it carried its neck.",
    },
  },
  {
    id: "saddle", name: "Saddle", title: "The Moving Floor", x: 47, y: 29, film: { x: 56.3, y: 33.3 }, metric: "Pelvic Kinematics: 3D Core Realignment",
    short: "At a walk the horse moves your pelvis in three dimensions, close to the pattern of human walking.", trains: "Core and balance",
    layers: {
      equine: "The back carries the stride straight into the rider's seat.",
      rider: "At a walk, about a hundred rhythmic three-dimensional movements a minute reach the pelvis, close to human walking.",
      builds: "Core strength and balance",
      legend: "Rajput riders trained bareback to build a seat that never moved.",
    },
  },
  {
    id: "flank", name: "Flank", title: "Legs that steer", x: 39, y: 46, film: { x: 65.7, y: 51.4 }, metric: "MICRO-PRESSURE STEERING INTERFACE",
    short: "The lightest leg pressure turns the horse. Hands stay free for the lance.", trains: "Precision without force",
    layers: {
      equine: "Sensitive skin and muscle answer the lightest leg pressure.",
      rider: "Steering with the legs needs inner-thigh strength and quiet control.",
      builds: "Precision without force",
      legend: "A rider with a lance in one hand steers with the legs alone.",
    },
  },
  {
    id: "reins", name: "Reins", title: "Ten Grams", x: 74, y: 30, film: { x: 26.0, y: 31.0 }, metric: "LIGHT-CONTACT INTERFACE",
    short: "The lightest steady contact is the whole conversation with a horse of several hundred kilograms. Shouting does nothing.", trains: "Precise communication",
    layers: {
      equine: "A mouth that answers very light, steady contact.",
      rider: "Hands, seat and legs must agree; both sides of the body coordinate.",
      builds: "Clear, calm communication",
      legend: "A light hand turns a horse of several hundred kilograms.",
    },
  },
  {
    id: "hoof", name: "Hoof", title: "Desert Feet", x: 58, y: 89, film: { x: 40.2, y: 93.3 }, metric: "DESERT-BRED SUSPENSION & CADENCE",
    short: "Hard, upright hooves bred to lift clean out of sand.", trains: "Rhythm and timing",
    layers: {
      equine: "The fetlock flexes like a spring; desert hooves are hard and upright.",
      rider: "Heels down, ankles soft: the rider absorbs the stride through the leg.",
      builds: "Rhythm and timing",
      legend: "Marwar's horses crossed soft sand on bare hooves.",
    },
  },
];

export const layerNames = [
  { key: "equine", label: "Equine science" },
  { key: "rider", label: "Rider" },
  { key: "builds", label: "What it builds" },
  { key: "legend", label: "From the legend" },
] as const;

/**
 * The home plate's detail panel: five nodes on the studio film (Reel 02 · The Instrument).
 * `id` matches a `hotspots` id and a point on the studio film (components/sections/anatomy/StudioFilm.tsx).
 * Wording follows the claims ledger (Blueprint Part 9): ears, "about a hundred" pelvic moves, one cited trial,
 * "upright, stacked posture", "deep core, back and inner-thigh muscles", "low impact on knees and ankles".
 * Folklore sits only in `legend`, which the panel labels as told. No figures beyond the ledger's (no BPM, no gram tensions).
 */
export type InstrumentNode = {
  id: string;
  /** Label on the marker and the panel header. */
  name: string;
  /** The named structure, shown beside the name. */
  region?: string;
  title: string;
  /** The part and its anatomy. */
  anatomy: string;
  /** What it teaches the rider (somatic impact). */
  teaches: string;
  /** What it builds. */
  benefit: string;
  /** Folklore, told as such. */
  legend: string;
  /** A finding, shown small under the rows. `cite` is kept for the record but not shown (owner, 29 Nov 2026: no raw citations on the page). */
  evidence?: { text: string; cite?: string };
};

export const instrumentNodes: InstrumentNode[] = [
  {
    id: "ears", name: "Ears", title: "180° of Attention",
    anatomy: "Lyre-shaped ears that curve inward until the tips touch, and rotate up to ~180° independently.",
    teaches: "A horse reads its rider's breathing and tension and answers it. The cadet learns to settle their own breath first, because the ears show at once when it has not.",
    benefit: "Composure, and the habit of noticing before reacting.",
    legend: "Marwar riders are said to have watched the ears at night, trusting them to turn toward ambushers in the dark.",
    evidence: {
      text: "In one randomised trial, children in a 12-week horse programme had lower stress-hormone levels than a wait-list group.",
      cite: "Pendry, Smith & Roeter, Human-Animal Interaction Bulletin, 2014",
    },
  },
  {
    id: "neck", name: "Neck", region: "Cervical crest", title: "The Crest",
    anatomy: "The high, arched crest of the neck, carried on the cervical vertebrae. The horse uses it as a counterweight to stay balanced when it turns or changes pace.",
    teaches: "A soft, level neck asks for a level rider: head stacked over the spine, not pushed forward. The cadet learns to shift balance with small movements, not force.",
    benefit: "Trains an upright, stacked posture: head over shoulders over hips, held lightly rather than rigidly.",
    legend: "Stablemen in Marwar are said to have judged a horse's readiness by how it carried its neck.",
  },
  {
    id: "saddle", name: "Saddle spine", region: "Thoracic axis", title: "The Moving Floor",
    anatomy: "The thoracic spine under the saddle: the line of the back that carries each stride from the hindquarters forward into the rider's seat.",
    teaches: "At a walk the horse moves the rider's pelvis in three dimensions about a hundred times a minute, close to the pattern of human walking. The cadet learns to follow it with a soft, stacked spine instead of bracing against it.",
    benefit: "Works the deep core, back and inner-thigh muscles at a steady, moderate effort.",
    legend: "Rajput riders are said to have learned their seat bareback, until it never seemed to move.",
  },
  {
    id: "flank", name: "Flank", title: "Legs that Steer",
    anatomy: "The side of the barrel just behind the girth, where the rider's lower leg rests, and the flank behind it. The skin and muscle here answer light leg pressure.",
    teaches: "Steering with the legs needs strong, quiet inner thighs and a still pelvis. Squeezing harder only stiffens the horse, so the cadet learns precision in place of force.",
    benefit: "Precision without force, from the deep core and inner-thigh muscles working together.",
    legend: "Marwar horses are said to have been trained to answer thigh pressure, so the rider's hands stayed free for the lance.",
  },
  {
    id: "hoof", name: "Fetlock & hoof", title: "Desert Feet",
    anatomy: "The fetlock joint flexes like a spring above a hard, upright hoof, and together they take each stride into the ground.",
    teaches: "Heels down, ankles soft: the rider absorbs the stride through the leg and keeps time with the horse's rhythm.",
    benefit: "Rhythm and timing, with low impact on knees and ankles.",
    legend: "Stories from Marwar say the horses crossed soft sand with no iron shoes at all.",
  },
];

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
