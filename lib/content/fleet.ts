import type { MediaKey } from "./media";

/**
 * Chapter 14 · The Studbook (/fleet). The sovereign roster from the founder's Chapter 14 directive (Part 02, 29 Nov 2026): seven
 * Marwari and five Kathiawari stallions, each with a heritage name, an English title, a coat and the studbook description, verbatim.
 * The fleet is 21 stallions (FLEET_TOTAL); these twelve are the ones shown.
 *
 * Owner decisions (29 Nov 2026):
 *  - No invented microchip numbers: every stallion reads "Microchipped · ISO 11784". Real numbers go in `chip` when they exist.
 *  - Portraits: the directive asks for twelve unified studio portraits (same neutral backdrop, real-photo texture). Until they are
 *    generated (docs/reference/generation/PORTRAITS.md), a stallion whose coat matches an existing studbook still uses it, and the others
 *    show their coat as a swatch. Set `image` when a portrait lands.
 */

export type HubSlug = "zone-01a-financial-district" | "zone-01b-begumpet";
export type StallStatus = "rest" | "arena" | "feed";
export type Family = "Marwari" | "Kathiawari";

export type Stallion = {
  id: string;
  n: string;
  name: string;
  /** The English title shown under the name, e.g. "The Warrior". */
  title: string;
  family: Family;
  coat: string;
  /** The coat's colour for the swatch; two values for a two-tone coat. */
  swatch: string | [string, string];
  description: string;
  hub: HubSlug;
  status: StallStatus;
  /** Real microchip number, when the record exists. None are published yet. */
  chip?: string;
  /** Portrait (media key). Missing until the unified portrait is made: the coat swatch shows instead. */
  image?: MediaKey;
};

export const statusLabel: Record<StallStatus, string> = { rest: "Rest", arena: "Arena session", feed: "Night feed" };

export const CHIP_LABEL = "Microchipped · ISO 11784";

export const fleet: Stallion[] = [
  { id: "kesar", n: "01", name: "Kesar", title: "The Warrior", family: "Marwari", coat: "Skewbald / Ablak", swatch: ["#efe6d8", "#7a4a2a"], hub: "zone-01b-begumpet", status: "rest", image: "fleetKesar",
    description: "Striking dual-tone coat paired with steady, courageous discipline; helps developing riders read balance and cadence clearly." },
  { id: "arbudh", n: "02", name: "Arbudh", title: "The Pillar", family: "Marwari", coat: "Light Bay, 4 Socks", swatch: "#a8723f", hub: "zone-01b-begumpet", status: "arena", image: "fleetArbudh",
    description: "Four white stockings and calm, unshakeable poise; a patient foundational mount that teaches cadets trust and steady posture." },
  { id: "zilzal", n: "03", name: "Zilzal", title: "The Tempest", family: "Marwari", coat: "Jet Black", swatch: "#141211", hub: "zone-01b-begumpet", status: "rest", image: "legendBlack",
    description: "Deep raven coat and proud inward-curving lyre ears; channels high athletic spirit into whisper-light arena control." },
  { id: "dhananjay", n: "04", name: "Dhananjay", title: "The Archer", family: "Marwari", coat: "Mahogany Bay", swatch: "#5a2e1c", hub: "zone-01a-financial-district", status: "arena",
    description: "Sure-footed rhythm and keen focus; anchors mounted archery and precision drills with unhurried composure." },
  { id: "shoorveer", n: "05", name: "Shoorveer", title: "The Fearless", family: "Marwari", coat: "Dark Bay, Blaze", swatch: "#2f1d14", hub: "zone-01a-financial-district", status: "rest", image: "fleetChetak",
    description: "Broad-chested desert lineage known for bold heart, clean transitions, and steady nerve under the lance." },
  { id: "gajraj", n: "06", name: "Gajraj", title: "The Commander", family: "Marwari", coat: "Dapple Grey", swatch: "#8f8a84", hub: "zone-01a-financial-district", status: "feed", image: "legendGrey",
    description: "Silver-dappled conformation with commanding presence and measured stride; sets the pace for senior squad formations." },
  { id: "pratap", n: "07", name: "Pratap", title: "The Glory", family: "Marwari", coat: "Golden Dun", swatch: "#c49a5c", hub: "zone-01b-begumpet", status: "rest",
    description: "Hardy Marwar endurance and noble carriage; rewards quiet hands, breath control, and respectful ground-to-saddle partnership." },
  { id: "ranbanka", n: "08", name: "Ranbanka", title: "The Valiant", family: "Kathiawari", coat: "Chestnut Gold", swatch: "#9a5a26", hub: "zone-01b-begumpet", status: "arena", image: "fleetVeer",
    description: "Alert Kathiawari profile with crisp lateral balance and clean corner geometry for intermediate arena schooling." },
  { id: "suryavanshi", n: "09", name: "Suryavanshi", title: "The Sunborn", family: "Kathiawari", coat: "Bright Chestnut", swatch: "#b0602a", hub: "zone-01a-financial-district", status: "rest",
    description: "Sunlit coat and agile, sure-footed movement; responds immediately to subtle seat weight and disciplined rein contact." },
  { id: "vajra", n: "10", name: "Vajra", title: "The Thunderbolt", family: "Kathiawari", coat: "Deep Bay", swatch: "#4a2817", hub: "zone-01a-financial-district", status: "arena",
    description: "Explosive athleticism governed by calm obedience; bridges foundational arena work with competitive readiness." },
  { id: "abhimanyu", n: "11", name: "Abhimanyu", title: "The Prince", family: "Kathiawari", coat: "Dark Chestnut", swatch: "#5e2f1a", hub: "zone-01b-begumpet", status: "rest",
    description: "Disciplined stamina and youthful spirit; guides intermediate cadets through collected trot and canter transitions." },
  { id: "yuvraj", n: "12", name: "Yuvraj", title: "The Heir", family: "Kathiawari", coat: "Light Bay", swatch: "#b07a45", hub: "zone-01b-begumpet", status: "feed",
    description: "Approachable, intelligent temperament that builds quiet confidence in cadets stepping into the stirrups for the first time." },
];

export const FLEET_TOTAL = 21;

/** The directive's closing line under the registry table (Chapter 14, Part 01 §3.2), verbatim. */
export const registryClosing = "More in the registered registry — you will see them in your school arena soon.";

export const stallionById = (id: string) => fleet.find((s) => s.id === id);

/** CSS background for a stallion's coat swatch (a diagonal split for a two-tone coat). */
export const swatchBackground = (s: Pick<Stallion, "swatch">) =>
  Array.isArray(s.swatch) ? `linear-gradient(135deg, ${s.swatch[0]} 0 50%, ${s.swatch[1]} 50% 100%)` : s.swatch;

/** Traditional Marwar colour names (Master Refinement §5). Not an official registry: white horses cannot be registered as Marwari (checked 4 Nov 2026, docs/audits/PRELAUNCH-FACT-CHECK.md). */
export const coatRegistry = [
  { n: "01", name: "Bhanwar / Telia Kumat", coat: "Dark bay", hex: "#2a1d15", line: "Deep mahogany body, dark points. Grounded endurance." },
  { n: "02", name: "Kala", coat: "Black", hex: "#0f0e0d", line: "Rare obsidian sheen. The sovereign vow of loyalty." },
  { n: "03", name: "Surang / Kumat", coat: "Chestnut & bay", hex: "#593822", line: "Rich copper-brown to the golden-red tones of a Thar sunset." },
  { n: "04", name: "Shwet / Kagra", coat: "Grey & dappled", hex: "#8c8882", line: "Silver and iron tones maturing into a silver-white coat." },
  { n: "05", name: "Nukra", coat: "Pure white", hex: "#d9d5cd", line: "Pure white, kept in ceremony. White horses cannot be registered as Marwari." },
  { n: "06", name: "Ablak", coat: "Piebald / skewbald", hex: "dual", line: "Striking two-tone contrast patterns of individuality." },
];

export const feeds = [
  { cam: "CAM 01", horse: "Shoorveer", place: "Stall 3", status: "REST" },
  { cam: "CAM 02", horse: "Ranbanka", place: "Arena", status: "SESSION" },
  { cam: "CAM 03", horse: "Zilzal", place: "Stall 7", status: "REST" },
  { cam: "CAM 04", horse: "Gajraj", place: "Stall 1", status: "NIGHT FEED" },
];

/**
 * The bridge into the stall-cams (Chapter 14 §6, verbatim): placed directly above "On camera, all night." so visitors are not dropped
 * into the night-vision feed without context.
 */
export const stableLogBridge = {
  title: "The Sovereign Stable Log",
  subtitle: "Connected to the BSAH Parent & Cadet App",
  body: "Every mount’s daily feed, veterinary round, workload cap, and evening rest check is logged digitally and synced with our academy roster—giving parents and school coordinators transparent visibility into how BSAH cares for its horses around the clock.",
} as const;

/** The daily stable routine (Chapter 14 §7: the afternoon hydration check moved to 16:30, after the heat). */
export const careLog = [
  { time: "05:30", item: "Water check", detail: "All stalls", result: "OK" },
  { time: "06:00", item: "Feed", detail: "Oats, lucerne, salt", result: "Logged" },
  { time: "06:20", item: "Hoof inspection", detail: "21 of 21", result: "Logged" },
  { time: "07:00", item: "Vet round", detail: "Temperatures, eyes, gait", result: "Clear" },
  { time: "15:30", item: "Tack check", detail: "Before sessions", result: "OK" },
  { time: "16:30", item: "Hydration log", detail: "Afternoon heat protocol", result: "Logged" },
  { time: "18:30", item: "Cool-down", detail: "Walk out, rugs on", result: "Done" },
  { time: "21:00", item: "Night feed", detail: "On camera", result: "Live" },
];

/**
 * "Foundation lines & temperament. One standard." (Chapter 14 §4, 29 Nov 2026: it replaced "Eight bloodlines. One ledger.", so the
 * emphasis is calm disposition, soundness and trainability, not pedigree). The index lists the roster's twelve, name and title.
 */
export const foundationLines = {
  label: "Chapter VI · Foundation lines",
  inscription: "Foundation lines & temperament.",
  voice: "One standard.",
  lede: "Every horse in the studbook is chosen for calm disposition, structural soundness and how well it teaches a cadet.",
} as const;

/**
 * R32 (2 Nov 2026): the opening of /fleet puts the academy's one rigged Marwari into three places it belongs, chosen with buttons.
 * Each world is a photographic plate (Higgsfield stills, `fleetWorld*` in media.ts) with the same 3D horse standing in front, lit to
 * match, and its own location sound (public/audio/LICENSES.md, "Location ambience"). `sound` says what the visitor will hear.
 */
export type FleetWorldId = "cavalry" | "village" | "field";
export const fleetWorlds: { id: FleetWorldId; label: string; title: string; line: string; image: MediaKey; sound: string }[] = [
  { id: "cavalry", label: "Cavalry", title: "Under the fort.", line: "A column of Marwar horsemen rides out below the hill fort at sunset: the work the breed was bred for, seen from a distance.", image: "fleetWorldCavalry", sound: "Desert wind, a distant drum, horses passing" },
  { id: "village", label: "Village", title: "In the lane.", line: "Water carried home, goats driven out, an elder on his charpai. In Marwar the horse has always been part of the day.", image: "fleetWorldVillage", sound: "A village afternoon, herders whistling" },
  { id: "field", label: "Field", title: "At the rack.", line: "Hay at the rack under the neem, and a tent-pegging lane marked out beyond the shamiana: where the horses spend their day.", image: "fleetWorldField", sound: "A horse eating, a far-off cheer" },
];

/**
 * Equine Welfare & Ethics (/fleet#welfare; owner's blueprint, 28 Nov 2026: Act I of the Index). Every line restates a practice
 * the site already publishes elsewhere (the safety orders, the stable log, the lore of trust and release); nothing new is claimed.
 */
export const welfare = {
  label: "Equine Welfare & Ethics",
  inscription: "The horse",
  voice: "comes first.",
  lede: "A cadet's first duty is to the horse. These are the standing rules every hub keeps.",
  principles: [
    { n: "01", title: "Checked before cadets", text: "Hooves, temperature and tack are checked before any cadet mounts. A horse that is not right does not work." },
    { n: "02", title: "A vet every day", text: "A daily veterinary round: temperatures, eyes, gait and hooves, written into the stable log." },
    { n: "03", title: "Workload caps and rest", text: "Every horse works within a daily session cap and has rest days. In the heat, sessions move to cooler hours and water is given every session." },
    { n: "04", title: "Trust and release", text: "No horse is dominated by force or shouting. Calm posture, clear aids, and pressure released the moment the horse tries." },
    { n: "05", title: "Temperament-tested school-masters", text: "Beginners ride calm, temperament-tested school-master horses, matched to the cadet's rank and size." },
    { n: "06", title: "Known by name", text: "Every horse is microchipped (ISO 11784), named in the studbook, and cared for by the cadets who ride it." },
  ],
} as const;
