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

/**
 * The six home pins (owner's blueprint, 28 Nov 2026) and a seventh, the fetlock and hoof, for the full seven-point study on
 * /anatomy (owner's directive, 29 Nov 2026). Equine biomechanics blended with horsemanship discipline. `short` is the
 * owner's wording, verbatim. Film positions measured on the stallion-plate-2811 frame (horse facing left).
 */
export const hotspots: Hotspot[] = [
  {
    id: "ears", name: "The Lyre Ears", title: "Alertness & Listening", x: 71, y: 10, film: { x: 27.7, y: 6.3 }, metric: "Up to ~180° Independent Rotation",
    short: "Signature inward-curving Marwari ears rotating up to ~180° independently; teaches cadets to read subtle focus and emotional shifts before asking for movement.", trains: "Alertness & Listening",
    layers: {
      equine: "Inward-curving lyre ears that rotate up to ~180° independently, each tracking its own sound.",
      rider: "The ears show where the horse's attention is. The cadet reads focus and emotional shifts before asking for anything.",
      builds: "Attention before action",
      legend: "Riders trusted the ears to point toward danger in the dark.",
    },
  },
  {
    id: "poll", name: "The Poll & Crest", title: "Balance & Softness", x: 66, y: 14, film: { x: 32.5, y: 11.5 }, metric: "Soft, Elastic Contact",
    short: "The sensitive nerve junction behind the ears; responds to soft, elastic rein contact—never pulling or force.", trains: "Balance & Softness",
    layers: {
      equine: "The poll, just behind the ears, and the arched crest of the neck behind it: the most sensitive point of the bridle.",
      rider: "Soft, elastic rein contact; the cadet never pulls. A level, soft neck asks for a level rider.",
      builds: "Softness and self-control",
      legend: "Stablemen judged a horse's readiness by how it carried its neck.",
    },
  },
  {
    id: "withers", name: "The Withers & Back", title: "Seat Alignment", x: 47, y: 29, film: { x: 52, y: 32.5 }, metric: "Ear–Shoulder–Hip–Heel",
    short: "The load-bearing bridge where the cadet's vertical plumb line (Ear–Shoulder–Hip–Heel) meets the horse's center of gravity.", trains: "Seat Alignment",
    layers: {
      equine: "The withers and back carry the rider's weight and pass each stride forward into the seat.",
      rider: "Ear, shoulder, hip and heel on one vertical line, over the horse's centre of gravity.",
      builds: "An upright, stacked posture",
      legend: "Rajput riders trained bareback to build a seat that never moved.",
    },
  },
  {
    id: "chest", name: "The Chest & Shoulder", title: "Courage & Stride", x: 66, y: 45, film: { x: 36, y: 45 }, metric: "Sloped Cavalry Shoulder",
    short: "Deep, sloped cavalry shoulder built for desert endurance, agile turns, and fearless forward impulsion.", trains: "Courage & Stride",
    layers: {
      equine: "A deep chest and a long, sloped shoulder: room for the heart and lungs, and a long reach in front.",
      rider: "The cadet learns to ride forward: steady impulsion, agile turns, no hesitation.",
      builds: "Courage to go forward",
      legend: "Marwar's horses were bred to carry a rider across the desert and back.",
    },
  },
  {
    id: "flank", name: "The Flank & Barrel", title: "The Leg Aid & Breath", x: 39, y: 46, film: { x: 57, y: 50 }, metric: "4–4–6 Breathing Rhythm",
    short: "Where the rider's calf whispers directional cues and where the horse senses the rider's 4–4–6 breathing rhythm.", trains: "The Leg Aid & Breath",
    layers: {
      equine: "The barrel behind the girth, where the rider's lower leg rests; the skin and muscle answer the lightest pressure.",
      rider: "The calf whispers the cue; the breath follows a 4–4–6 rhythm the horse can feel.",
      builds: "Precision and calm breath",
      legend: "A rider with a lance in one hand steers with the legs alone.",
    },
  },
  {
    id: "hocks", name: "The Hocks & Hindquarters", title: "Engine & Collection", x: 30, y: 70, film: { x: 70.5, y: 68 }, metric: "Coiled Hind Engine",
    short: "The coiled muscular springs driving balanced transitions, square halts, and tent-pegging gallop control.", trains: "Engine & Collection",
    layers: {
      equine: "The hindquarters and hocks are the horse's engine: they coil, push and carry.",
      rider: "Balanced transitions and square halts come from behind, and so does control at the tent-pegging gallop.",
      builds: "Collection and control",
      legend: "A cavalry horse wheels on its hocks.",
    },
  },
  {
    id: "hoof", name: "The Fetlock & Hoof", title: "Rhythm & the Desert Foot", x: 58, y: 89, film: { x: 40.2, y: 93.3 }, metric: "Desert-Bred Suspension",
    short: "The fetlock flexes like a spring above a hard, upright hoof bred to lift clean out of sand: the rider keeps time with it, heels down and ankles soft.", trains: "Rhythm & Timing",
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
 * The home plate's detail panel: six nodes on the studio film (owner's blueprint, 28 Nov 2026).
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
    id: "ears", name: "The Lyre Ears", region: "Alertness & Listening", title: "Alertness & Listening",
    anatomy: "Signature inward-curving Marwari ears rotating up to ~180° independently.",
    teaches: "Teaches cadets to read subtle focus and emotional shifts before asking for movement.",
    benefit: "Composure, and the habit of noticing before reacting.",
    legend: "Marwar riders are said to have watched the ears at night, trusting them to turn toward ambushers in the dark.",
  },
  {
    id: "poll", name: "The Poll & Crest", region: "Balance & Softness", title: "Balance & Softness",
    anatomy: "The sensitive nerve junction behind the ears, and the arched crest of the neck.",
    teaches: "Responds to soft, elastic rein contact—never pulling or force.",
    benefit: "Soft hands and an upright, stacked carriage.",
    legend: "Stablemen in Marwar are said to have judged a horse's readiness by how it carried its neck.",
  },
  {
    id: "withers", name: "The Withers & Back", region: "Seat Alignment", title: "Seat Alignment",
    anatomy: "The load-bearing bridge of the withers and back.",
    teaches: "Where the cadet's vertical plumb line (Ear–Shoulder–Hip–Heel) meets the horse's center of gravity.",
    benefit: "Works the deep core, back and inner-thigh muscles at a steady, moderate effort.",
    legend: "Rajput riders are said to have learned their seat bareback, until it never seemed to move.",
  },
  {
    id: "chest", name: "The Chest & Shoulder", region: "Courage & Stride", title: "Courage & Stride",
    anatomy: "Deep, sloped cavalry shoulder.",
    teaches: "Built for desert endurance, agile turns, and fearless forward impulsion: the cadet learns to ride forward without hesitation.",
    benefit: "Courage, and a long, confident stride.",
    legend: "Marwar's horses are said to have carried their riders across the desert and home again.",
  },
  {
    id: "flank", name: "The Flank & Barrel", region: "The Leg Aid & Breath", title: "The Leg Aid & Breath",
    anatomy: "The barrel and flank behind the girth, where the rider's lower leg rests.",
    teaches: "Where the rider's calf whispers directional cues and where the horse senses the rider's 4–4–6 breathing rhythm.",
    benefit: "Precision without force, and a calm, regulated breath.",
    legend: "Marwar horses are said to have been trained to answer thigh pressure, so the rider's hands stayed free for the lance.",
  },
  {
    id: "hocks", name: "The Hocks & Hindquarters", region: "Engine & Collection", title: "Engine & Collection",
    anatomy: "The coiled muscular springs of the hindquarters and hocks.",
    teaches: "Driving balanced transitions, square halts, and tent-pegging gallop control.",
    benefit: "Rhythm, collection and control, with low impact on knees and ankles.",
    legend: "Cavalry horsemen say a good horse turns on its hocks.",
  },
  {
    id: "hoof", name: "The Fetlock & Hoof", region: "Rhythm & the Desert Foot", title: "Rhythm & the Desert Foot",
    anatomy: "The fetlock joint flexes like a spring above a hard, upright hoof.",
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
