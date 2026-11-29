import type { MediaKey } from "./media";

/**
 * Chapter 14 · The Studbook. The roster is the owner's (Chapter 14 directive, 29 Nov 2026): twelve stallions, seven Marwari and
 * five Kathiawari, with their names, titles, coats and studbook descriptions verbatim. Only what the owner supplied is published:
 * the earlier sample fields (microchip digits, age, height, hub, stall status, pedigree) are retired, and the microchip column
 * reads "Registered" until the real ISO 11784 numbers are supplied (owner's developer, 29 Nov 2026).
 */

export type HubSlug = "zone-01a-financial-district" | "zone-01c-gachibowli" | "zone-01b-begumpet";

export type Stallion = {
  id: string;
  /** The sovereign name. */
  name: string;
  /** The English title, e.g. "The Warrior". */
  title: string;
  family: "Marwari" | "Kathiawari";
  coat: string;
  /** The owner's official studbook description, verbatim. */
  description: string;
  /** A portrait already on the site, used until the stallion's own studio portrait is made (see `fleetPortraits`). */
  photo?: MediaKey;
};

export const fleet: Stallion[] = [
  { id: "kesar", name: "Kesar", title: "The Warrior", family: "Marwari", coat: "Skewbald / Ablak", photo: "fleetKesar", description: "Striking dual-tone coat paired with steady, courageous discipline; helps developing riders read balance and cadence clearly." },
  { id: "arbudh", name: "Arbudh", title: "The Pillar", family: "Marwari", coat: "Light Bay, 4 Socks", photo: "fleetArbudh", description: "Four white stockings and calm, unshakeable poise; a patient foundational mount that teaches cadets trust and steady posture." },
  { id: "zilzal", name: "Zilzal", title: "The Tempest", family: "Marwari", coat: "Jet Black", photo: "legendBlack", description: "Deep raven coat and proud inward-curving lyre ears; channels high athletic spirit into whisper-light arena control." },
  { id: "dhananjay", name: "Dhananjay", title: "The Archer", family: "Marwari", coat: "Mahogany Bay", description: "Sure-footed rhythm and keen focus; anchors mounted archery and precision drills with unhurried composure." },
  { id: "shoorveer", name: "Shoorveer", title: "The Fearless", family: "Marwari", coat: "Dark Bay, Blaze", photo: "fleetChetak", description: "Broad-chested desert lineage known for bold heart, clean transitions, and steady nerve under the lance." },
  { id: "gajraj", name: "Gajraj", title: "The Commander", family: "Marwari", coat: "Dapple Grey", photo: "legendGrey", description: "Silver-dappled conformation with commanding presence and measured stride; sets the pace for senior squad formations." },
  { id: "pratap", name: "Pratap", title: "The Glory", family: "Marwari", coat: "Golden Dun", description: "Hardy Marwar endurance and noble carriage; rewards quiet hands, breath control, and respectful ground-to-saddle partnership." },
  { id: "ranbanka", name: "Ranbanka", title: "The Valiant", family: "Kathiawari", coat: "Chestnut Gold", photo: "fleetVeer", description: "Alert Kathiawari profile with crisp lateral balance and clean corner geometry for intermediate arena schooling." },
  { id: "suryavanshi", name: "Suryavanshi", title: "The Sunborn", family: "Kathiawari", coat: "Bright Chestnut", description: "Sunlit coat and agile, sure-footed movement; responds immediately to subtle seat weight and disciplined rein contact." },
  { id: "vajra", name: "Vajra", title: "The Thunderbolt", family: "Kathiawari", coat: "Deep Bay", description: "Explosive athleticism governed by calm obedience; bridges foundational arena work with competitive readiness." },
  { id: "abhimanyu", name: "Abhimanyu", title: "The Prince", family: "Kathiawari", coat: "Dark Chestnut", description: "Disciplined stamina and youthful spirit; guides intermediate cadets through collected trot and canter transitions." },
  { id: "yuvraj", name: "Yuvraj", title: "The Heir", family: "Kathiawari", coat: "Light Bay", description: "Approachable, intelligent temperament that builds quiet confidence in cadets stepping into the stirrups for the first time." },
];

/**
 * The twelve studio portraits the owner asked for (one neutral seamless studio backdrop, natural photographic texture). Not yet
 * made: generation credits ran out on 29 Nov 2026 (brief in PROGRESS.md). Add a stallion's file to public/images/fleet/portraits/
 * and its id here; the registry uses it in place of `photo` or the named plate.
 */
export const fleetPortraits: Partial<Record<string, string>> = {};

/** The closing line under the registry (owner's copy, verbatim). */
export const registryClose = "More in the registered registry — you will see them in your school arena soon.";

/** The bridge into the stall-cam (owner's copy, verbatim). */
export const stableLogBridge = {
  title: "The Sovereign Stable Log — Connected to the BSAH Parent & Cadet App",
  body: "Every mount’s daily feed, veterinary round, workload cap, and evening rest check is logged digitally and synced with our academy roster—giving parents and school coordinators transparent visibility into how BSAH cares for its horses around the clock.",
};

export const FLEET_TOTAL = 21;

/** Traditional Marwar colour names (Master Refinement §5). Not an official registry: white horses cannot be registered as Marwari (checked 4 Nov 2026, docs/audits/PRELAUNCH-FACT-CHECK.md). */
export const coatRegistry = [
  { n: "01", name: "Bhanwar / Telia Kumat", coat: "Dark bay", hex: "#2a1d15", line: "Deep mahogany body, dark points. Grounded endurance." },
  { n: "02", name: "Kala", coat: "Black", hex: "#0f0e0d", line: "Rare obsidian sheen. The sovereign vow of loyalty." },
  { n: "03", name: "Surang / Kumat", coat: "Chestnut & bay", hex: "#593822", line: "Rich copper-brown to the golden-red tones of a Thar sunset." },
  { n: "04", name: "Shwet / Kagra", coat: "Grey & dappled", hex: "#8c8882", line: "Silver and iron tones maturing into a silver-white coat." },
  { n: "05", name: "Nukra", coat: "Pure white", hex: "#d9d5cd", line: "Pure white, kept in ceremony. White horses cannot be registered as Marwari." },
  { n: "06", name: "Ablak", coat: "Piebald / skewbald", hex: "dual", line: "Striking two-tone contrast patterns of individuality." },
];

/** The planned stall-cam (the page says the cameras are planned); the names are the roster's. */
export const feeds = [
  { cam: "CAM 01", horse: "Shoorveer", place: "Stall 3", status: "REST" },
  { cam: "CAM 02", horse: "Ranbanka", place: "Arena", status: "SESSION" },
  { cam: "CAM 03", horse: "Zilzal", place: "Stall 7", status: "REST" },
  { cam: "CAM 04", horse: "Gajraj", place: "Stall 1", status: "NIGHT FEED" },
];

/**
 * The daily stable routine (owner's directive, 29 Nov 2026: the vet round at 07:00 and the hydration log at 16:30, after the heat).
 * A routine every mount follows, not one recorded day, so no individual incident is shown.
 */
export const careLog = [
  { time: "05:30", item: "Water check", detail: "All stalls", result: "Checked" },
  { time: "06:00", item: "Feed", detail: "Oats, lucerne, salt", result: "Logged" },
  { time: "06:20", item: "Hoof inspection", detail: "Every mount", result: "Logged" },
  { time: "07:00", item: "Vet round", detail: "Temperatures, eyes, gait", result: "Logged" },
  { time: "15:30", item: "Tack check", detail: "Before sessions", result: "Checked" },
  { time: "16:30", item: "Hydration log", detail: "Afternoon heat protocol", result: "Logged" },
  { time: "18:30", item: "Cool-down", detail: "Walk out, rugs on", result: "Logged" },
  { time: "21:00", item: "Night feed", detail: "Evening rest check", result: "Logged" },
];

/**
 * Foundation lines & temperament (owner, 29 Nov 2026: "One standard.", replacing the pedigree-led "Eight bloodlines"): the
 * roster by breed and coat, with the one quality each brings to a cadet, drawn from the owner's studbook descriptions.
 */
export const bloodlines = [
  { name: "Kesar", breed: "Marwari", coat: "Skewbald / Ablak", trait: "Steady, courageous discipline" },
  { name: "Arbudh", breed: "Marwari", coat: "Light bay, four socks", trait: "Calm, unshakeable poise" },
  { name: "Zilzal", breed: "Marwari", coat: "Jet black", trait: "Spirit under whisper-light control" },
  { name: "Dhananjay", breed: "Marwari", coat: "Mahogany bay", trait: "Unhurried composure" },
  { name: "Shoorveer", breed: "Marwari", coat: "Dark bay, blaze", trait: "Steady nerve, clean transitions" },
  { name: "Gajraj", breed: "Marwari", coat: "Dapple grey", trait: "Measured stride" },
  { name: "Pratap", breed: "Marwari", coat: "Golden dun", trait: "Rewards quiet hands" },
  { name: "Ranbanka", breed: "Kathiawari", coat: "Chestnut gold", trait: "Crisp lateral balance" },
  { name: "Suryavanshi", breed: "Kathiawari", coat: "Bright chestnut", trait: "Answers subtle seat weight" },
  { name: "Vajra", breed: "Kathiawari", coat: "Deep bay", trait: "Athleticism under calm obedience" },
  { name: "Abhimanyu", breed: "Kathiawari", coat: "Dark chestnut", trait: "Disciplined stamina" },
  { name: "Yuvraj", breed: "Kathiawari", coat: "Light bay", trait: "Builds quiet confidence" },
] as const;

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
